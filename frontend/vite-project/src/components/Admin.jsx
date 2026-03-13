import { useState } from "react";

function Admin() {

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [duration, setDuration] = useState("");
    const [benefits, setBenefits] = useState("");

    const createPlan = async () => {

        const response = await fetch("http://localhost:3001/api/plans", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                price,
                duration,
                benefits: benefits.split(",")
            })
        });

        const data = await response.json();

        alert(data.message);

    };

    return (

        <div className="bg-gray-900 text-white p-10">

            <h2 className="text-3xl font-bold text-blue-500 mb-6">
                Admin Panel
            </h2>

            <div className="grid gap-4 max-w-md">

                <input
                    className="p-3 bg-gray-800 rounded"
                    placeholder="Plan Name"
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className="p-3 bg-gray-800 rounded"
                    placeholder="Price"
                    onChange={(e) => setPrice(e.target.value)}
                />

                <input
                    className="p-3 bg-gray-800 rounded"
                    placeholder="Duration (months)"
                    onChange={(e) => setDuration(e.target.value)}
                />

                <input
                    className="p-3 bg-gray-800 rounded"
                    placeholder="Benefits (comma separated)"
                    onChange={(e) => setBenefits(e.target.value)}
                />

                <button
                    onClick={createPlan}
                    className="bg-blue-500 p-3 rounded hover:bg-blue-600"
                >
                    Create Plan
                </button>

            </div>

        </div>
    );
}

export default Admin;