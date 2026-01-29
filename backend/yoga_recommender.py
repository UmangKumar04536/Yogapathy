import json
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "data", "yogaposes.json")



class YogaRecommender:
    def __init__(self):
        with open(DATA_PATH, "r", encoding="utf-8") as f:
            self.poses = json.load(f)

    def recommend(self, issue_description: str, has_injury: bool):
        issue_text = issue_description.lower()
        recommendations = []

        for pose in self.poses:
            score = 0
            reasons = []

            # Match ailments
            for ailment in pose.get("ailments_helped", []):
                if ailment.lower() in issue_text:
                    score += 3
                    reasons.append(f"Helps with {ailment}")

            # Match benefits
            for benefit in pose.get("benefits", []):
                if any(word in benefit.lower() for word in issue_text.split()):
                    score += 1
                    reasons.append("Relevant benefit")

            # Injury-safe filtering
            if has_injury:
                contraindications = " ".join(
                    pose.get("contraindications", [])
                ).lower()
                if "injury" in contraindications:
                    score -= 5
                    reasons.append("May not be safe for injury")

            if score > 0:
                recommendations.append({
                    "pose": pose["english_name"],
                    "score": score,
                    "reasons": list(set(reasons))
                })

        recommendations.sort(key=lambda x: x["score"], reverse=True)
        return recommendations[:5]