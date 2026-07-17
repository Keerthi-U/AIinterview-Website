"""Resume Analysis routes.

Accepts a file upload (.txt or .pdf) or raw text, runs the resume analyzer,
and returns a structured score + suggestions.

PDF extraction is layered for maximum reliability:
  1. pdfplumber  - best text extraction for digital PDFs (Word/GDocs/LaTeX)
  2. PyPDF2      - second attempt for digital PDFs pdfplumber misses
  3. OCR         - scanned / image-only PDFs via pytesseract + pdf2image
Each stage degrades gracefully if its dependency is missing.
"""
import io
import os
import logging
from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from ..utils import login_required
from ..ai import resume_analyzer

logger = logging.getLogger(__name__)

bp = Blueprint("resume", __name__)

ALLOWED = {".txt", ".pdf", ".md"}

# Minimum characters of text we consider a "real" extraction (below this,
# the PDF is almost certainly scanned/image-only and we should try OCR).
_MIN_TEXT_LEN = 20


def _ocr_available():
    """True if pytesseract + pdf2image import AND tesseract binary is configured."""
    try:
        import pytesseract  # noqa: F401
        from pdf2image import convert_from_bytes  # noqa: F401
        return True
    except ImportError:
        return False


def _configure_tesseract():
    """Point pytesseract at the binary path from env, if provided.

    Lets OCR work without putting tesseract on the system PATH.
    """
    path = os.environ.get("TESSERACT_PATH")
    if not path:
        return
    try:
        import pytesseract
        pytesseract.pytesseract.tesseract_cmd = path
        logger.info("Tesseract path set from TESSERACT_PATH=%s", path)
    except ImportError:
        pass


_configure_tesseract()


def _extract_with_pdfplumber(data):
    try:
        import pdfplumber
        with pdfplumber.open(io.BytesIO(data)) as pdf:
            parts = []
            for page in pdf.pages:
                parts.append(page.extract_text() or "")
            return "\n".join(parts).strip()
    except ImportError:
        logger.debug("pdfplumber not installed; skipping")
        return ""
    except Exception as e:
        logger.warning("pdfplumber extraction failed: %s", e)
        return ""


def _extract_with_pypdf2(data):
    try:
        from PyPDF2 import PdfReader
        reader = PdfReader(io.BytesIO(data))
        text = "\n".join((page.extract_text() or "") for page in reader.pages)
        return text.strip()
    except ImportError:
        logger.debug("PyPDF2 not installed; skipping")
        return ""
    except Exception as e:
        logger.warning("PyPDF2 extraction failed: %s", e)
        return ""


def _extract_with_ocr(data):
    """Rasterize PDF pages and OCR them. Returns '' on any failure."""
    try:
        from pdf2image import convert_from_bytes
        import pytesseract
    except ImportError:
        logger.info("OCR libs not installed; skipping OCR")
        return ""
    try:
        # Poppler binaries (Windows: bundled with the poppler-windows release).
        # pdf2image finds them on PATH; POPPLER_PATH avoids editing system PATH.
        poppler_path = os.environ.get("POPPLER_PATH") or None
        images = convert_from_bytes(data, dpi=300, poppler_path=poppler_path)
        parts = [pytesseract.image_to_string(img) for img in images]
        return "\n".join(parts).strip()
    except Exception as e:
        logger.warning("OCR failed: %s", e)
        return ""


def _extract_text(file_storage):
    """Pull text from .txt/.md directly, or layered-extract from .pdf."""
    filename = secure_filename(file_storage.filename or "")
    ext = "." + filename.rsplit(".", 1)[-1].lower() if "." in filename else ""
    if ext not in ALLOWED:
        return None, f"Unsupported file type. Use one of {sorted(ALLOWED)}."

    if ext in (".txt", ".md"):
        raw = file_storage.read()
        try:
            return raw.decode("utf-8"), None
        except UnicodeDecodeError:
            return raw.decode("latin-1", errors="ignore"), None

    # --- PDF: layered extraction with graceful degradation ---
    data = file_storage.read()

    text = _extract_with_pdfplumber(data)
    if len(text) < _MIN_TEXT_LEN:
        text = _extract_with_pypdf2(data)

    if len(text) >= _MIN_TEXT_LEN:
        return text, None

    # Little/no embedded text -> try OCR (scanned/image PDFs).
    logger.info("No embedded text in %r; trying OCR", filename)
    ocr_text = _extract_with_ocr(data)
    if len(ocr_text) >= _MIN_TEXT_LEN:
        return ocr_text, None

    # Everything failed - give a specific, actionable error.
    if not _ocr_available():
        return (
            None,
            "This PDF has no extractable text (it looks scanned). "
            "Install Tesseract + Poppler and set TESSERACT_PATH to enable OCR, "
            "or upload a .txt resume.",
        )
    return None, "Could not extract any text from this PDF. Try a different file or upload .txt."


@bp.post("/analyze")
def analyze():
    # Resume analysis works for logged-in users; fall back to anonymous if no JWT.
    data_text = request.form.get("text") or (request.get_json(silent=True) or {}).get("text")
    target_role = request.form.get("role") or (request.get_json(silent=True) or {}).get("role")

    text = data_text or ""
    if "file" in request.files:
        file_storage = request.files["file"]
        if file_storage.filename:
            extracted, err = _extract_text(file_storage)
            if err:
                return jsonify(error=err), 400
            text = extracted

    if not text.strip():
        return jsonify(error="Provide resume text or upload a .txt/.pdf file."), 400

    report = resume_analyzer.analyze_resume(text, target_role)
    return jsonify(report=report)
