import API from "../services/api";
import React from "react";

import { useNavigate } from "react-router-dom";

function Assessment() {
  const navigate = useNavigate();

  const submitAssessment = async () => {
    await API.post("/health-profile", {
      issue_type: "Back Pain",
      issue_description: "Lower back stiffness",
      has_injury: false,
      injury_description: ""
    });

    navigate("/recommendation");
  };

  return <button onClick={submitAssessment}>Submit Assessment</button>;
}

export default Assessment;
