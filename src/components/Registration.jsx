import React, { useState } from 'react'

const Registration = () => {

    const [status, setstatus] = useState(true);
    const [username, setusername] = useState("");
    const [password, setpassword] = useState("");

    const btnSubmitClick = () => {
        alert("Registration submitted!");
    }

    const btnReSubmitClick = () => {
        alert("Registration resubmitted!");
    }

    const validusername = (value) => {
        if (value.length >= 8 && password.length >= 5) {
            setstatus(false);
        } else {
            setstatus(true);
        }
    }

    const validpassword = (value) => {
        if (value.length >= 5 && username.length >= 8) {
            setstatus(false);
        } else {
            setstatus(true);
        }
    }

    return (
        <div style={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "linear-gradient(-45deg, #ff9a9e, #fad0c4, #a18cd1, #fbc2eb)",
            backgroundSize: "400% 400%",
            animation: "gradient 10s ease infinite"
        }}>

            <style>
                {`
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                `}
            </style>

            <div style={{
                backdropFilter: "blur(15px)",
                background: "rgba(255,255,255,0.2)",
                padding: "40px",
                borderRadius: "20px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                color: "white"
            }}>

                <h2 style={{ textAlign: "center" }}>✨ Registration ✨</h2>

                <table>
                    <tbody>

                        <tr>
                            <td>Name</td>
                            <td>
                                <input
                                    type="text"
                                    placeholder='Enter your name'
                                    value={username}
                                    onChange={(e) => {
                                        setusername(e.target.value);
                                        validusername(e.target.value);
                                    }}
                                    style={{ borderRadius: "8px", padding: "5px" }}
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Email</td>
                            <td>
                                <input type="email" placeholder='Enter your email'
                                    style={{ borderRadius: "8px", padding: "5px" }}
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Password</td>
                            <td>
                                <input
                                    type="password"
                                    placeholder='Enter your password'
                                    value={password}
                                    onChange={(e) => {
                                        setpassword(e.target.value);
                                        validpassword(e.target.value);
                                    }}
                                    style={{ borderRadius: "8px", padding: "5px" }}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td>Confirm Password</td>
                            <td>
                                <input type="password"
                                    placeholder='Confirm your password'
                                    style={{ borderRadius: "8px", padding: "5px" }}
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <button
                                    disabled={status}
                                    onClick={btnSubmitClick}
                                    style={{
                                        padding: "8px 15px",
                                        borderRadius: "10px",
                                        border: "none",
                                        cursor: "pointer"
                                    }}
                                >
                                    Submit
                                </button>
                            </td>
                            <td>
                                <button
                                    onClick={btnReSubmitClick}
                                    style={{
                                        padding: "8px 15px",
                                        borderRadius: "10px",
                                        border: "none",
                                        cursor: "pointer"
                                    }}
                                >
                                    ReSubmit
                                </button>
                            </td>
                        </tr>

                        <tr>
                            <td colSpan="2">
                                <h5>{username} ::: {status.toString()}</h5>
                            </td>
                        </tr>

                    </tbody>
                </table>

            </div>
        </div>
    )
}

export default Registration;