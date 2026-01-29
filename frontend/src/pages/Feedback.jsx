import API from "../services/api";

function Feedback() {
  const submitFeedback = async () => {
    await API.post("/feedback", {
      session_id: 1,
      relieved: true,
      pain_before: 7,
      pain_after: 3,
      comments: "Feeling better"
    });

    alert("Feedback submitted");
  };

  return <button onClick={submitFeedback}>Submit Feedback</button>;
}

export default Feedback;
