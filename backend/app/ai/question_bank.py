"""Question banks for every interview/test type.

This is the FREE, offline "AI" — a structured knowledge base of role-specific
questions, MCQs, and aptitude problems. To upgrade to a real LLM later, you only
need to replace the functions in routes that pull from here.
"""
import random

# ---------------------------------------------------------------------------
# Open-ended interview questions (mock / HR / technical)
# ---------------------------------------------------------------------------

INTERVIEW_QUESTIONS = {
    # ---- MOCK (general behavioral + role blend) ----
    "mock": {
        "Software Engineer": [
            "Tell me about a challenging bug you solved recently and how you approached it.",
            "Describe a project you're proud of. What was your role?",
            "How do you keep your technical skills up to date?",
            "Tell me about a time you disagreed with a teammate. How did you resolve it?",
        ],
        "Data Analyst": [
            "Walk me through a dataset you analyzed end to end.",
            "How do you handle missing or inconsistent data?",
            "Describe a time your analysis changed a business decision.",
            "Which visualization do you choose for showing trends over time, and why?",
        ],
        "default": [
            "Tell me about yourself.",
            "Why are you interested in this role?",
            "What are your greatest strengths?",
            "Where do you see yourself in five years?",
            "Describe a time you overcame a significant obstacle.",
        ],
    },
    # ---- HR / behavioral ----
    "hr": {
        "default": [
            "Tell me about yourself.",
            "What are your greatest strengths and weaknesses?",
            "Why do you want to work for our company?",
            "Describe a time you worked under pressure. How did you handle it?",
            "Where do you see yourself in five years?",
            "Tell me about a conflict you had at work and how you resolved it.",
            "Why should we hire you over other candidates?",
            "What motivates you to do your best work?",
            "Describe your ideal work environment.",
            "How do you handle feedback and criticism?",
        ]
    },
    # ---- TECHNICAL (role-specific) ----
    "technical": {
        "Software Engineer": [
            "Explain the difference between an array and a linked list.",
            "What is the time complexity of binary search and why?",
            "How does garbage collection work in languages like Java or Python?",
            "Describe how you would design a URL shortener like bit.ly.",
            "What is the difference between SQL and NoSQL databases?",
        ],
        "Data Analyst": [
            "Write a SQL query to find the second-highest salary in a table.",
            "Explain the difference between INNER JOIN and LEFT JOIN.",
            "What is the difference between supervised and unsupervised learning?",
            "How would you detect outliers in a dataset?",
            "Explain what p-value means in hypothesis testing.",
        ],
        "Full Stack Developer": [
            "Explain the React component lifecycle.",
            "What is the difference between localStorage and cookies?",
            "How do you handle CORS errors in a web application?",
            "Describe REST API design best practices.",
            "What is the event loop in Node.js?",
        ],
        "default": [
            "Explain a technical concept you know well as if to a beginner.",
            "Describe the architecture of a system you have built.",
            "How do you ensure your code is maintainable?",
            "What testing strategies do you use?",
            "How do you approach debugging a hard problem?",
        ],
    },
}


def get_questions(interview_type, role=None, count=5):
    """Return up to `count` questions for the given interview type/role.

    Falls back to 'default' if the specific role is unknown.
    """
    bank = INTERVIEW_QUESTIONS.get(interview_type, INTERVIEW_QUESTIONS["mock"])
    role = role if role and role in bank else "default"
    pool = list(bank.get(role, bank["default"]))
    random.shuffle(pool)
    return pool[:count]


# ---------------------------------------------------------------------------
# Skill Assessment — MCQs per topic
# ---------------------------------------------------------------------------

ASSESSMENT_QUESTIONS = {
    "Python": [
        {"q": "Which keyword creates a function in Python?", "options": ["function", "def", "func", "define"], "answer": 1},
        {"q": "What is the output of: print(type([]))?", "options": ["<class 'list'>", "<class 'array'>", "<class 'tuple'>", "<class 'dict'>"], "answer": 0},
        {"q": "Which of these is immutable?", "options": ["list", "dict", "tuple", "set"], "answer": 2},
        {"q": "How do you start a single-line comment?", "options": ["//", "#", "/*", "--"], "answer": 1},
        {"q": "What does len('hello') return?", "options": ["4", "5", "6", "Error"], "answer": 1},
    ],
    "JavaScript": [
        {"q": "Which keyword declares a block-scoped variable?", "options": ["var", "let", "function", "global"], "answer": 1},
        {"q": "What does '===' check?", "options": ["value only", "type only", "value and type", "reference only"], "answer": 2},
        {"q": "Which is NOT a primitive type?", "options": ["string", "number", "object", "boolean"], "answer": 2},
        {"q": "How do you write an arrow function?", "options": ["x => x*2", "function => x", "=> x", "arrow(x)"], "answer": 0},
        {"q": "What does Array.map() return?", "options": ["a new array", "the same array", "a boolean", "undefined"], "answer": 0},
    ],
    "SQL": [
        {"q": "Which clause filters rows?", "options": ["ORDER BY", "WHERE", "GROUP BY", "HAVING"], "answer": 1},
        {"q": "Which keyword adds a new row?", "options": ["ADD", "INSERT", "CREATE", "UPDATE"], "answer": 1},
        {"q": "What does PRIMARY KEY enforce?", "options": ["nullable", "uniqueness", "speed", "encryption"], "answer": 1},
        {"q": "Which JOIN returns all rows from both tables?", "options": ["INNER", "LEFT", "RIGHT", "FULL"], "answer": 3},
        {"q": "What does SELECT COUNT(*) return?", "options": ["first row", "row count", "column names", "max value"], "answer": 1},
    ],
    "React": [
        {"q": "What manages state in function components?", "options": ["this.state", "useState", "stateful", "useMemory"], "answer": 1},
        {"q": "What is JSX?", "options": ["a database", "JS syntax extension", "a CSS framework", "a testing tool"], "answer": 1},
        {"q": "Which hook runs side effects?", "options": ["useMemo", "useEffect", "useRef", "useCallback"], "answer": 1},
        {"q": "What does a component return?", "options": ["JSON", "JSX", "CSS", "SQL"], "answer": 1},
        {"q": "How is a prop accessed in a child?", "options": ["global.var", "props.name", "state.name", "this.prop"], "answer": 1},
    ],
}

DEFAULT_ASSESSMENT = [
    {"q": "What does an API typically return?", "options": ["JSON", "HTML only", "CSS", "Images"], "answer": 0},
    {"q": "Which data structure uses LIFO?", "options": ["Queue", "Stack", "Array", "Tree"], "answer": 1},
    {"q": "Big-O of linear search?", "options": ["O(1)", "O(log n)", "O(n)", "O(n^2)"], "answer": 2},
    {"q": "Which is a version control system?", "options": ["Docker", "Git", "Jenkins", "Nginx"], "answer": 1},
    {"q": "HTTP status code for 'Not Found'?", "options": ["200", "301", "404", "500"], "answer": 2},
]


def get_assessment(topic=None, count=5):
    """Return up to `count` MCQs for the given topic (default bank if unknown)."""
    pool = list(ASSESSMENT_QUESTIONS.get(topic, DEFAULT_ASSESSMENT))
    random.shuffle(pool)
    return pool[:count]


# ---------------------------------------------------------------------------
# Aptitude Test — quantitative / logical / verbal
# ---------------------------------------------------------------------------

APTITUDE_QUESTIONS = [
    {"q": "If a train travels 60 km in 1.5 hours, its speed is?", "options": ["30 km/h", "40 km/h", "90 km/h", "45 km/h"], "answer": 1, "category": "quantitative"},
    {"q": "Find the next number: 2, 6, 12, 20, ?", "options": ["28", "30", "32", "36"], "answer": 1, "category": "quantitative"},
    {"q": "What is 15% of 200?", "options": ["25", "30", "35", "40"], "answer": 1, "category": "quantitative"},
    {"q": "If 5x = 45, then x = ?", "options": ["7", "8", "9", "10"], "answer": 2, "category": "quantitative"},
    {"q": "Odd one out: 3, 5, 7, 9, 11", "options": ["3", "5", "9", "11"], "answer": 2, "category": "logical"},
    {"q": "Which word is the synonym of 'Happy'?", "options": ["Sad", "Joyful", "Angry", "Tired"], "answer": 1, "category": "verbal"},
    {"q": "All roses are flowers. Some flowers fade quickly. So:", "options": ["All roses fade", "Some roses may fade", "No roses fade", "Roses are not flowers"], "answer": 1, "category": "logical"},
    {"q": "Choose the correctly spelled word.", "options": ["Recieve", "Receive", "Receeve", "Receve"], "answer": 1, "category": "verbal"},
    {"q": "If CAT = 24, DOG = 26, then FOX = ?", "options": ["42", "44", "46", "48"], "answer": 1, "category": "logical"},
    {"q": "A is B's brother. B is C's mother. How is A related to C?", "options": ["Father", "Uncle", "Brother", "Son"], "answer": 1, "category": "logical"},
]


def get_aptitude_questions(count=10):
    pool = list(APTITUDE_QUESTIONS)
    random.shuffle(pool)
    return pool[:count]


# ---------------------------------------------------------------------------
# FAQ seed data (served from /api/faq)
# ---------------------------------------------------------------------------

FAQS = [
    {"question": "How does the AI mock interview work?",
     "answer": "Our AI generates role-specific questions based on your profile and target company. You answer via text, and the AI analyzes your response, providing feedback on content, confidence, and communication."},
    {"question": "Is my data secure and private?",
     "answer": "Absolutely. Passwords are hashed with industry standards and your interview results and personal data are never shared with third parties."},
    {"question": "Can I practice for specific companies?",
     "answer": "Yes! Our question bank is tailored to roles like Software Engineer, Data Analyst, and Full Stack Developer, with more being added regularly."},
    {"question": "What makes the career recommendations accurate?",
     "answer": "Our system analyzes your saved skills and matches them against real career requirements, computing a job-readiness percentage for each role."},
    {"question": "Is there a free plan available?",
     "answer": "Yes! The entire platform is free to use — create an account, upload your skills, take interviews and assessments, and get career recommendations at no cost."},
]
