import os
import json
import numpy as np

class EndeeClient:
    def __init__(self, collection_name="resumes"):
        self.collection_name = collection_name
        self.host = os.getenv("ENDEE_HOST", "localhost")
        self.port = os.getenv("ENDEE_PORT", "8000")
        
        # In a real environment, this would connect to the cluster:
        # self.client = endee.Client(host=self.host, port=self.port)
        # self.client.create_collection(self.collection_name)
        
        # Local mock storage for the demo
        self._mock_db = []

    def insert_embedding(self, doc_id: str, embedding: list, metadata: dict = None):
        """Insert a vector embedding with metadata into Endee."""
        # Real implementation:
        # self.client.insert(self.collection_name, id=doc_id, vector=embedding, metadata=metadata)
        
        self._mock_db.append({
            "id": doc_id,
            "vector": np.array(embedding),
            "metadata": metadata or {}
        })
        return True

    def search(self, query_vector: list, top_k: int = 5):
        """Semantic similarity search in Endee."""
        # Real implementation:
        # return self.client.search(self.collection_name, query_vector, limit=top_k)
        
        if not self._mock_db:
            return []
            
        q_vec = np.array(query_vector)
        results = []
        for doc in self._mock_db:
            # Cosine similarity
            sim = np.dot(q_vec, doc["vector"]) / (np.linalg.norm(q_vec) * np.linalg.norm(doc["vector"]) + 1e-9)
            results.append({
                "id": doc["id"],
                "score": float(sim),
                "metadata": doc["metadata"]
            })
            
        results.sort(key=lambda x: x["score"], reverse=True)
        return results[:top_k]

# Global instance for dependency injection
endee_client = EndeeClient()
