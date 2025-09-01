import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';


const Home = () => {
    const [name, setName] = useState("");
    const navigate = useNavigate();


    function handleSubmit(e) {
        e.preventDefault();
        if (!name || name.trim() === "") {
            alert("Please enter your name!");
            return;
        }

        navigate("/quiz", { state: { userName: name } })
    }

    return (
        <div>
            <h2 className='display-2 text-center text-success'>Welcome to the Quiz</h2>
            <div className="container w-25">
                <div className="container mt-5">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="nameInput" className="form-label">
                                Enter Your Name
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                id="nameInput"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter name"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">
                            Start Quiz
                        </button>
                    </form>
                </div>

            </div>
        </div>
    )
}

export default Home