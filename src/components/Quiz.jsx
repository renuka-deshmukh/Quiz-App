import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import questions from "../Questions";

const QuizPage = () => {
    const { state } = useLocation();
    const userName = state?.userName || "Guest";
    const navigate = useNavigate();
    const [timeLeft, setTimeLeft] = useState(120);
    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});


    useEffect(() => {
        if (timeLeft <= 0) {
            navigate("/result", {
                state: { score, total: questions.length, userName },
            });
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, navigate, score, userName]);


    const handleSelect = (option) => {
        const newAnswers = { ...selectedAnswers, [currentQ]: option };
        setSelectedAnswers(newAnswers);


        if (option === questions[currentQ].answer) {
    
            if (!selectedAnswers[`scored_${currentQ}`]) {
                setScore(score + 1);
                newAnswers[`scored_${currentQ}`] = true;
            }
        }

        // auto next or finish
        if (currentQ < questions.length - 1) {
            setCurrentQ(currentQ + 1);
        } else {
            navigate("/result", {
                state: { score: option === questions[currentQ].answer ? score + 1 : score, total: questions.length, userName },
            });
        }
    };

    const handleNext = () => {
        if (currentQ < questions.length - 1) {
            setCurrentQ(currentQ + 1);
        }
    };

    const handlePrevious = () => {
        if (currentQ > 0) {
            setCurrentQ(currentQ - 1);
        }
    };

    return (
        <div className="container mt-5">
            <div className="text-center mb-3">
                <h5 className="text-danger">
                    Time Left: {Math.floor(timeLeft / 60)}:
                    {String(timeLeft % 60).padStart(2, "0")}
                </h5>
            </div>

            <h2 className="text-center mb-4 text-primary">Welcome, {userName}!</h2>

            {/* Question */}
            <div className="card shadow p-4">
                <h4 className="mb-3">
                    Q{currentQ + 1}. {questions[currentQ].question}
                </h4>

                {/* Options */}
                <div className="d-grid gap-2">
                    {questions[currentQ].options.map((opt, index) => (
                        <button
                            key={index}
                            className={`btn ${selectedAnswers[currentQ] === opt
                                    ? "btn-primary"
                                    : "btn-outline-primary"
                                }`}
                            onClick={() => handleSelect(opt)}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            {/* Navigation */}
            <div className="d-flex justify-content-between mt-4">
                <button
                    className="btn btn-secondary"
                    onClick={handlePrevious}
                    disabled={currentQ === 0}
                >
                    Previous
                </button>

                <button
                    className="btn btn-primary"
                    onClick={handleNext}
                    disabled={currentQ === questions.length - 1}
                >
                    Next
                </button>
            </div>

            {/* Progress */}
            <p className="text-center mt-3">
                Question {currentQ + 1} of {questions.length}
            </p>
        </div>
    );
};

export default QuizPage;
