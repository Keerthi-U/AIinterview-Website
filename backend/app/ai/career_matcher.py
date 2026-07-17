"""Career recommendation engine.

Matches the user's saved skills against a knowledge base of careers, computing
a job-readiness percentage for each. Returns ranked roles with salary + roadmap.
"""
import re

# Career knowledge base: required skills + expected salary + learning roadmap.
# Skills are matched case-insensitively as substrings.
CAREERS = [
    {
        "title": "Software Engineer",
        "icon": "lucide:code-2",
        "color": "emerald",
        "salary": "$120K",
        "description": "Build and maintain software systems for top tech companies.",
        "skills_required": ["python", "dsa", "data structure", "algorithm", "system design", "java", "c++", "sql"],
        "roadmap": ["Master Data Structures & Algorithms", "Learn a backend framework (Django/Flask/Express)",
                    "Study System Design fundamentals", "Build 2-3 full projects", "Practice 150+ coding problems"],
    },
    {
        "title": "Data Analyst",
        "icon": "lucide:bar-chart-3",
        "color": "blue",
        "salary": "$105K",
        "description": "Transform raw data into actionable business insights.",
        "skills_required": ["sql", "python", "tableau", "excel", "powerbi", "statistics", "pandas"],
        "roadmap": ["Master SQL queries & joins", "Learn Python (pandas, numpy)",
                    "Study statistics & probability", "Learn a BI tool (Tableau/Power BI)", "Build a data portfolio"],
    },
    {
        "title": "Cloud Engineer",
        "icon": "lucide:cloud",
        "color": "purple",
        "salary": "$135K",
        "description": "Design and manage cloud infrastructure at scale.",
        "skills_required": ["aws", "azure", "docker", "kubernetes", "linux", "terraform", "ci/cd"],
        "roadmap": ["Learn Linux fundamentals", "Get AWS/Azure certified",
                    "Master Docker & containers", "Learn Kubernetes orchestration", "Study Infrastructure as Code"],
    },
    {
        "title": "ML Engineer",
        "icon": "lucide:brain",
        "color": "gold",
        "salary": "$150K",
        "description": "Build and deploy machine learning models in production.",
        "skills_required": ["python", "tensorflow", "pytorch", "mlops", "ml", "machine learning", "statistics", "deep learning"],
        "roadmap": ["Strengthen math & statistics", "Learn Python ML libraries",
                    "Master supervised/unsupervised learning", "Study deep learning frameworks", "Learn MLOps & deployment"],
    },
    {
        "title": "Cybersecurity Analyst",
        "icon": "lucide:shield",
        "color": "red",
        "salary": "$115K",
        "description": "Protect organizations from cyber threats and vulnerabilities.",
        "skills_required": ["network security", "siem", "ethical hacking", "linux", "cryptography", "firewall", "penetration testing"],
        "roadmap": ["Learn networking fundamentals", "Study operating systems (Linux/Windows)",
                    "Master security tools (SIEM, Wireshark)", "Learn ethical hacking basics", "Get Security+ or CEH certified"],
    },
    {
        "title": "Full Stack Developer",
        "icon": "lucide:smartphone",
        "color": "cyan",
        "salary": "$110K",
        "description": "Develop complete web applications from frontend to backend.",
        "skills_required": ["react", "node", "node.js", "mongodb", "javascript", "html", "css", "sql", "express"],
        "roadmap": ["Master HTML, CSS & JavaScript", "Learn a frontend framework (React)",
                    "Learn Node.js + Express", "Study databases (SQL + MongoDB)", "Build & deploy a full-stack app"],
    },
    {
        "title": "DevOps Engineer",
        "icon": "lucide:git-branch",
        "color": "indigo",
        "salary": "$130K",
        "description": "Automate and streamline development and deployment pipelines.",
        "skills_required": ["docker", "kubernetes", "ci/cd", "linux", "aws", "jenkins", "terraform", "ansible"],
        "roadmap": ["Learn Linux & scripting (Bash/Python)", "Master Git & version control",
                    "Learn CI/CD (Jenkins/GitHub Actions)", "Master Docker & Kubernetes", "Study cloud (AWS/Azure)"],
    },
    {
        "title": "Data Scientist",
        "icon": "lucide:line-chart",
        "color": "teal",
        "salary": "$140K",
        "description": "Build predictive models and extract insights from complex data.",
        "skills_required": ["python", "ml", "machine learning", "statistics", "pandas", "sql", "deep learning", "r"],
        "roadmap": ["Master statistics & probability", "Learn Python (pandas, numpy, scikit-learn)",
                    "Study machine learning algorithms", "Learn data visualization", "Build ML portfolio projects"],
    },
]

# Default recommendations when user has no skills on file.
DEFAULT_TOP = ["Software Engineer", "Full Stack Developer", "Data Analyst",
               "Cloud Engineer", "ML Engineer", "Cybersecurity Analyst"]


def _match(user_skills):
    """Return list of (career, matched_skills, readiness %)."""
    norm = [s.lower().strip() for s in user_skills if s]
    results = []
    for career in CAREERS:
        required = career["skills_required"]
        matched = []
        for req in required:
            if any(req in u or u in req for u in norm):
                matched.append(req)
        # Readiness = fraction of required skill-groups covered, capped at 100.
        readiness = round((len(set(matched)) / len(required)) * 100) if required else 0
        # Give at least a baseline so recommendations aren't all 0%.
        results.append((career, matched, min(readiness, 100)))
    return results


def recommend(user_skills, limit=6):
    """Rank careers by job-readiness for the given skills.

    Always returns at least `limit` entries (fills with top defaults if needed).
    """
    matched = _match(user_skills)
    # Sort by readiness desc, then career name for stable ordering.
    matched.sort(key=lambda x: (-x[2], x[0]["title"]))

    if not user_skills:
        # No skills yet — return defaults at 0% to nudge the user to add skills.
        out = []
        for title in DEFAULT_TOP[:limit]:
            career = next(c for c in CAREERS if c["title"] == title)
            out.append({**career, "matched_skills": [], "job_readiness": 0})
        return out

    out = []
    for career, m, readiness in matched[:limit]:
        out.append({
            **career,
            "matched_skills": m,
            "job_readiness": readiness,
        })
    return out


def best_match(user_skills):
    """Return the single best-matching career (for the dashboard card)."""
    recs = recommend(user_skills, limit=1)
    return recs[0] if recs else None
