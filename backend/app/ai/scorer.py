"""Answer scoring engine.

Heuristic scorer that evaluates free-text interview answers using:
  - keyword coverage (does the answer mention the important terms?)
  - length / detail (too short = underdeveloped, too long = rambling)
  - structure (sentences, bullet markers, STAR-method cues)

Returns a 0-100 score plus sub-scores and human-readable feedback.
No external services — fully offline and free.
"""
import re

# Terms that signal a well-structured behavioral answer (STAR method).
STRUCTURE_CUES = ["situation", "task", "action", "result", "first", "then",
                  "finally", "because", "therefore", "for example", "in summary"]


def _keyword_coverage(answer, keywords):
    """Fraction (0-1) of keywords present in the answer."""
    if not keywords:
        return 0.5
    low = answer.lower()
    hits = sum(1 for kw in keywords if kw.lower() in low)
    return hits / len(keywords)


def _length_score(answer):
    """Reward answers between 40 and 320 words."""
    words = len(answer.split())
    if words == 0:
        return 0.0
    if words < 20:
        return 0.3
    if words < 40:
        return 0.6
    if words <= 320:
        return 1.0
    if words <= 450:
        return 0.8
    return 0.6


def _structure_score(answer):
    """Reward sentences and structural cue words."""
    sentences = max(len(re.split(r"[.!?]+", answer)) - 1, 0)
    low = answer.lower()
    cue_hits = sum(1 for cue in STRUCTURE_CUES if cue in low)
    # 3+ sentences and a cue word => full marks.
    s = min(sentences / 3.0, 1.0) * 0.6 + min(cue_hits / 2.0, 1.0) * 0.4
    return min(s, 1.0)


def score_answer(answer, keywords=None):
    """Score a single answer.

    Returns dict with content/communication/confidence/score + feedback text.
    `keywords` is an optional list of important terms for the question.
    """
    answer = (answer or "").strip()
    if not answer:
        return {
            "score": 0.0,
            "confidence": 0.0,
            "communication": 0.0,
            "feedback": "No answer provided. Try to respond to every question, even briefly.",
            "strengths": [],
            "improvements": ["Answer the question — even a short response scores better than none."],
        }

    content = _keyword_coverage(answer, keywords)          # 0-1
    comm = (_length_score(answer) + _structure_score(answer)) / 2  # 0-1
    # Confidence proxy: decent length + presence of assertive words.
    assertive = any(w in answer.lower() for w in
                    ["i led", "i built", "i solved", "i improved", "i delivered", "responsible", "achieved"])
    confidence = min((0.5 + 0.3 * (_length_score(answer)) + (0.2 if assertive else 0.0)), 1.0)

    score = round((content * 0.5 + comm * 0.3 + confidence * 0.2) * 100, 1)

    # --- Build feedback text ---
    strengths, improvements = [], []
    if content >= 0.6:
        strengths.append("Your answer covers the key points related to the question.")
    else:
        improvements.append("Add more relevant keywords or specifics related to the question.")
    if _length_score(answer) >= 0.9:
        strengths.append("Good length — detailed but not rambling.")
    elif _length_score(answer) < 0.7:
        improvements.append("Elaborate further; your answer is a bit brief.")
    if _structure_score(answer) >= 0.7:
        strengths.append("Well-structured response with clear flow.")
    else:
        improvements.append("Structure your answer — try the STAR method (Situation, Task, Action, Result).")
    if assertive:
        strengths.append("Confident, ownership-oriented language detected.")
    else:
        improvements.append("Use confident phrasing ('I led', 'I delivered') to show ownership.")

    if not strengths:
        strengths.append("You attempted the question — that's a great start.")
    if not improvements:
        improvements.append("Strong answer — keep practicing to maintain consistency.")

    feedback = (
        f"You scored {score}/100. "
        + ("Overall a solid response. " if score >= 70 else
           "There's room for improvement. " if score >= 40 else
           "Let's work on this one. ")
        + "Strengths: " + " ".join(strengths)
    )

    return {
        "score": score,
        "confidence": round(confidence * 100, 1),
        "communication": round(comm * 100, 1),
        "feedback": feedback,
        "strengths": strengths,
        "improvements": improvements,
    }


def aggregate_results(answers_scores):
    """Average a list of per-answer score dicts into one interview summary."""
    if not answers_scores:
        return {"score": 0, "confidence": 0, "communication": 0,
                "feedback": "No answers were submitted.", "strengths": [], "improvements": []}
    n = len(answers_scores)
    avg = lambda key: round(sum(a[key] for a in answers_scores) / n, 1)
    all_strengths = [s for a in answers_scores for s in a.get("strengths", [])]
    all_improvements = list({s for a in answers_scores for s in a.get("improvements", [])})
    overall = avg("score")
    feedback = (
        f"Overall interview score: {overall}/100. "
        + ("Excellent performance — interview-ready! " if overall >= 80 else
           "Good effort, polish the weaker areas. " if overall >= 60 else
           "Keep practicing — focus on the improvements below. ")
    )
    return {
        "score": overall,
        "confidence": avg("confidence"),
        "communication": avg("communication"),
        "feedback": feedback,
        "strengths": list(dict.fromkeys(all_strengths))[:4],   # unique, top 4
        "improvements": all_improvements[:5],
    }
