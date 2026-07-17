"""Resume analysis engine.

Parses resume text and scores it on:
  - section completeness (summary, experience, skills, education, projects)
  - action-verb usage
  - length appropriateness
  - keyword richness

Returns a 0-100 score plus structured, actionable feedback.
Supports plain text and raw PDF-extracted text (no heavy deps).
"""
import re

REQUIRED_SECTIONS = {
    "summary": ["summary", "objective", "profile", "about"],
    "experience": ["experience", "employment", "work history", "professional"],
    "education": ["education", "academic", "university", "college", "degree"],
    "skills": ["skills", "technical skills", "technologies", "competencies"],
    "projects": ["projects", "portfolio", "achievements"],
}

ACTION_VERBS = [
    "led", "built", "developed", "created", "designed", "implemented", "managed",
    "improved", "optimized", "delivered", "launched", "automated", "analyzed",
    "architected", "engineered", "streamlined", "spearheaded", "coordinated",
    "achieved", "increased", "reduced", "established", "maintained", "deployed",
]

# Common tech keywords — denser resumes score higher.
TECH_KEYWORDS = [
    "python", "java", "javascript", "react", "node", "sql", "aws", "docker",
    "kubernetes", "git", "rest", "api", "html", "css", "mongodb", "flask",
    "django", "tensorflow", "machine learning", "data", "cloud", "linux",
]


def analyze_resume(text, target_role=None):
    """Analyze resume text and return a structured report."""
    text = (text or "").strip()
    if not text:
        return {
            "score": 0,
            "feedback": "No readable text found in the uploaded resume.",
            "sections_found": [],
            "sections_missing": list(REQUIRED_SECTIONS.keys()),
            "action_verbs": [],
            "suggestions": ["Upload a text-based PDF or .txt resume for analysis."],
        }

    low = text.lower()
    words = text.split()
    word_count = len(words)

    # --- Section detection ---
    sections_found, sections_missing = [], []
    for section, markers in REQUIRED_SECTIONS.items():
        if any(m in low for m in markers):
            sections_found.append(section)
        else:
            sections_missing.append(section)
    section_ratio = len(sections_found) / len(REQUIRED_SECTIONS)

    # --- Action verbs ---
    verb_hits = [v for v in ACTION_VERBS if v in low]
    verb_score = min(len(verb_hits) / 5.0, 1.0)

    # --- Keyword density ---
    kw_hits = [k for k in TECH_KEYWORDS if k in low]
    kw_score = min(len(kw_hits) / 8.0, 1.0)

    # --- Length ---
    if word_count < 150:
        length_score = 0.4
    elif word_count <= 700:
        length_score = 1.0
    elif word_count <= 1000:
        length_score = 0.8
    else:
        length_score = 0.6

    score = round((section_ratio * 0.4 + verb_score * 0.25 +
                   kw_score * 0.2 + length_score * 0.15) * 100)

    # --- Suggestions ---
    suggestions = []
    if "summary" in sections_missing:
        suggestions.append("Add a professional summary at the top (2-3 lines about your profile).")
    if "experience" in sections_missing:
        suggestions.append("Include an Experience section with your roles and impact.")
    if "skills" in sections_missing:
        suggestions.append("List a Skills section with relevant technologies.")
    if "projects" in sections_missing:
        suggestions.append("Add a Projects section to showcase practical work.")
    if len(verb_hits) < 3:
        suggestions.append("Use strong action verbs (e.g. 'Led', 'Built', 'Optimized') to describe achievements.")
    if word_count < 150:
        suggestions.append("Your resume is quite short — add more detail about your experience and projects.")
    if len(kw_hits) < 5:
        suggestions.append("Include more relevant technical keywords to pass automated (ATS) screening.")
    if target_role and target_role.lower() not in low:
        suggestions.append(f"Tailor your resume to mention '{target_role}' and related terms explicitly.")
    if not suggestions:
        suggestions.append("Great resume! Keep it updated with your latest projects and metrics.")

    feedback = (
        f"Resume score: {score}/100. "
        + ("Excellent — your resume is strong and well-structured." if score >= 80 else
           "Good foundation — address the suggestions below to strengthen it." if score >= 60 else
           "Needs improvement — focus on the suggestions below.")
    )

    return {
        "score": score,
        "feedback": feedback,
        "word_count": word_count,
        "sections_found": sections_found,
        "sections_missing": sections_missing,
        "action_verbs": verb_hits,
        "tech_keywords": kw_hits,
        "suggestions": suggestions,
    }
