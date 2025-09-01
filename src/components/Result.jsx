import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Result = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { score, total, userName } = state || { score: 0, total: 0, userName: "Guest" };

  return (
    <div className="container mt-5 text-center">
      <h2 className="text-success">Quiz Completed 🎉</h2>
      <h4>Well done, {userName}!</h4>
      <p className="lead">
        You scored <strong>{score}</strong> out of <strong>{total}</strong>
      </p>

      <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
        Play Again
      </button>
    </div>
  );
};

export default Result;
