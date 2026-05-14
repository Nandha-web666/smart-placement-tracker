import random

class AIService:
    def __init__(self):
        # In a production environment, we'd load:
        # from sentence_transformers import SentenceTransformer
        # self.model = SentenceTransformer('all-MiniLM-L6-v2')
        pass

    def get_embedding(self, text: str) -> list:
        """
        Generate a vector embedding for a piece of text.
        Mock implementation for demo: generates a random vector of length 384.
        """
        # For real implementation:
        # return self.model.encode(text).tolist()
        
        # Mock vector for demonstration
        return [random.uniform(-1, 1) for _ in range(384)]
        
    def analyze_resume_text(self, text: str) -> dict:
        """
        Use an LLM (OpenAI or open-source) to extract insight.
        """
        # In production: Send to OpenAI API with structured output
        
        # Mocking intelligence for demo purposes
        text_lower = text.lower()
        matched_skills = []
        if "react" in text_lower: matched_skills.append("React")
        if "python" in text_lower: matched_skills.append("Python")
        
        return {
            "score": random.randint(65, 95),
            "matched_skills": matched_skills if matched_skills else ["Python", "FastAPI"],
            "missing_skills": ["Kubernetes", "GraphQL", "AWS"],
            "recommendations": [
                "Consider adding a certification in Cloud Architecture.",
                "Highlight quantifiable achievements in your previous role."
            ]
        }

ai_service = AIService()
