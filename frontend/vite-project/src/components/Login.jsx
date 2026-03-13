import { useState } from "react";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const loginUser = async () => {

        const response = await fetch("http://localhost:3001/api/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        if (data.token) {

            localStorage.setItem("token", data.token);
            localStorage.setItem("userId", data.user._id);

            alert("Login successful");

        } else {

            alert(data.message);

        }

    };

    return (

        <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">

            <div className="bg-gray-800 p-8 rounded-xl w-80">

                <h2 className="text-2xl font-bold text-blue-500 mb-6">
                    Login
                </h2>

                <input
                    className="w-full p-3 mb-4 bg-gray-700 rounded"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    className="w-full p-3 mb-4 bg-gray-700 rounded"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={loginUser}
                    className="w-full bg-blue-500 p-3 rounded hover:bg-blue-600"
                >
                    Login
                </button>

            </div>

        </div>
    );
}

export default Login;