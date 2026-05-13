"""
Job & Education Recommendation Engine for Afghan Stack
Uses AI to match citizens with opportunities
"""

from typing import List, Dict, Optional
import re


class JobRecommender:
    """AI-powered job and scholarship recommendation engine"""

    def __init__(self):
        self.skill_keywords = {
            'programming': ['python', 'javascript', 'java', 'react', 'django', 'fastapi', 'sql'],
            'data': ['data analysis', 'machine learning', 'ai', 'statistics', 'excel', 'tableau'],
            'management': ['project management', 'leadership', 'team', 'agile', 'scrum'],
            'healthcare': ['medical', 'nursing', 'pharmacy', 'health', 'clinical'],
            'education': ['teaching', 'training', 'curriculum', 'pedagogy'],
            'engineering': ['civil', 'mechanical', 'electrical', 'construction'],
            'finance': ['accounting', 'finance', 'banking', 'audit', 'tax'],
        }

    def extract_skills(self, cv_text: str) -> List[str]:
        """Extract skills from CV text"""
        cv_lower = cv_text.lower()
        found_skills = []

        for category, keywords in self.skill_keywords.items():
            for keyword in keywords:
                if keyword in cv_lower:
                    found_skills.append(keyword)

        return list(set(found_skills))

    def calculate_match_score(self, cv_text: str, job: Dict) -> float:
        """Calculate match score between CV and job"""
        cv_skills = self.extract_skills(cv_text)
        job_text = f"{job.get('title', '')} {job.get('description', '')} {job.get('requirements', '')}".lower()

        if not cv_skills:
            return 0.5  # Default score if no skills detected

        matches = sum(1 for skill in cv_skills if skill in job_text)
        score = min(1.0, matches / max(len(cv_skills), 1))

        # Boost score for exact title match
        cv_lower = cv_text.lower()
        job_title = job.get('title', '').lower()
        if any(word in cv_lower for word in job_title.split()):
            score = min(1.0, score + 0.2)

        return round(score, 2)

    def rank_jobs(self, cv_text: str, jobs: List[Dict]) -> List[Dict]:
        """Rank jobs by match score"""
        scored_jobs = []
        for job in jobs:
            score = self.calculate_match_score(cv_text, job)
            scored_jobs.append({
                **job,
                'match_score': score,
                'match_percentage': int(score * 100),
            })

        return sorted(scored_jobs, key=lambda x: x['match_score'], reverse=True)

    def recommend_scholarships(self, citizen_profile: Dict, scholarships: List[Dict]) -> List[Dict]:
        """Recommend scholarships based on citizen profile"""
        recommendations = []

        field_of_study = citizen_profile.get('field_of_study', '').lower()
        gpa = float(citizen_profile.get('gpa', '0').replace('/', ' ').split()[0] or 0)

        for scholarship in scholarships:
            score = 0.5  # Base score

            # Field match
            scholarship_field = scholarship.get('field', '').lower()
            if scholarship_field == 'all fields' or field_of_study in scholarship_field:
                score += 0.3

            # GPA requirement
            if gpa >= 3.5:
                score += 0.2

            recommendations.append({
                **scholarship,
                'match_score': min(1.0, score),
                'recommended': score >= 0.7,
            })

        return sorted(recommendations, key=lambda x: x['match_score'], reverse=True)

    def get_career_suggestions(self, skills: List[str], lang: str = 'en') -> List[str]:
        """Suggest career paths based on skills"""
        suggestions = {
            'programming': {
                'en': ['Software Engineer', 'Web Developer', 'AI Engineer', 'Data Scientist'],
                'ps': ['سافټویر انجینر', 'ویب ډیولپر', 'AI انجینر'],
                'fa': ['مهندس نرم‌افزار', 'توسعه‌دهنده وب', 'مهندس هوش مصنوعی'],
            },
            'data': {
                'en': ['Data Analyst', 'Business Intelligence', 'ML Engineer'],
                'ps': ['د معلوماتو تحلیلګر', 'ML انجینر'],
                'fa': ['تحلیلگر داده', 'مهندس یادگیری ماشین'],
            },
            'management': {
                'en': ['Project Manager', 'Operations Manager', 'Team Lead'],
                'ps': ['د پروژې مدیر', 'د عملیاتو مدیر'],
                'fa': ['مدیر پروژه', 'مدیر عملیات'],
            },
        }

        lang_key = 'ps' if lang == 'pashto' else 'fa' if lang == 'dari' else 'en'
        result = []

        for skill in skills:
            for category, careers in suggestions.items():
                if skill in self.skill_keywords.get(category, []):
                    result.extend(careers.get(lang_key, careers['en']))

        return list(set(result))[:5]


job_recommender = JobRecommender()
