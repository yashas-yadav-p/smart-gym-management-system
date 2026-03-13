import { useEffect, useState } from "react";

function Plans() {

    const [plans, setPlans] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/api/plans")
            .then(res => res.json())
            .then(data => setPlans(data))
            .catch(err => console.log(err));
    }, []);

    const subscribePlan = async (planId) => {

        const userId = localStorage.getItem("userId");

        if (!userId) {
            alert("Please login first");
            return;
        }

        const response = await fetch("http://localhost:3001/api/membership", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                userId,
                planId
            })

        });

        const data = await response.json();

        alert(data.message);

    };

    return (

        <div className="bg-gray-900 text-white">

            {/* HERO SECTION */}

            <div className="text-center py-24 px-6">

                <h1 className="text-5xl font-bold text-blue-500">
                    Transform Your Fitness Journey
                </h1>

                <p className="mt-6 text-gray-400 max-w-xl mx-auto">
                    Join SmartGym today and access premium gym equipment,
                    professional trainers and personalized fitness programs.
                </p>

                <button
                    onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}
                    className="mt-8 px-8 py-3 bg-blue-500 rounded-lg hover:bg-blue-600"
                >
                    Explore Plans
                </button>

            </div>


            {/* PLANS SECTION */}

            <div className="py-20 px-10">

                <h2 className="text-4xl font-bold text-center text-blue-500">
                    Membership Plans
                </h2>

                <p className="text-center text-gray-400 mt-3">
                    Choose a plan that fits your fitness goals
                </p>

                <div className="grid md:grid-cols-3 gap-10 mt-12 max-w-6xl mx-auto">

                    {plans.map((plan) => (

                        <div
                            key={plan._id}
                            className="bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-700
                         hover:scale-105 transition-transform duration-300"
                        >

                            <h3 className="text-2xl font-bold text-blue-400">
                                {plan.name}
                            </h3>

                            <p className="text-4xl font-bold mt-4 text-white">
                                ₹{plan.price}
                            </p>

                            <p className="text-gray-400 mt-2">
                                {plan.duration} months
                            </p>

                            <ul className="mt-6 space-y-2 text-gray-300">

                                {plan.benefits.map((benefit, index) => (
                                    <li key={index}>✓ {benefit}</li>
                                ))}

                            </ul>

                            <button
                                onClick={() => subscribePlan(plan._id)}
                                className="mt-8 w-full bg-blue-500 py-3 rounded-lg
                           hover:bg-blue-600 transition"
                            >
                                Subscribe Now
                            </button>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    );
}

export default Plans;