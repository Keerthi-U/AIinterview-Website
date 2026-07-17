"""AI package — free, offline intelligence for INTERVIA AI.

To swap in a real LLM later, replace the implementations in the submodules;
the route blueprints import from here so no other code needs to change.
"""
from . import question_bank, scorer, career_matcher, resume_analyzer

__all__ = ["question_bank", "scorer", "career_matcher", "resume_analyzer"]
