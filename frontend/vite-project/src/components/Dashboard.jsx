import { useEffect, useState } from "react";

function Dashboard() {

    const [memberships, setMemberships] = useState([]);

    const userId = "69b2fc76b73d7532ffa81cb6";

    useEffect(() => {

        fetch(`http://localhost:3001/api/membership/${userId}`)
            .then(res => res.json())
            .then(data => setMemberships(data))
            .catch(err => console.log(err));

    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-white px-10 py-20">

            <h1 className="text-4xl font-bold text-blue-500 text-center">
                My Membership
            </h1>

            <div className="mt-10 grid md:grid-cols-2 gap-8">

                {memberships.map((membership) => (

                    <div
                        key={membership._id}
                        className="bg-gray-800 p-6 rounded-xl shadow-lg"
                    >

                        <h2 className="text-2xl font-bold text-blue-400">
                            {membership.planId.name}
                        </h2>

                        <p className="mt-2 text-gray-300">
                            Price: ₹{membership.planId.price}
                        </p>

                        <p className="text-gray-300">
                            Duration: {membership.planId.duration} months
                        </p>

                        <p className="text-gray-300">
                            Expiry Date: {new Date(membership.expiryDate).toDateString()}
                        </p>

                        <h3 className="mt-4 text-lg font-semibold">
                            Benefits
                        </h3>

                        <ul className="mt-2 text-gray-400">

                            {membership.planId.benefits.map((benefit, index) => (
                                <li key={index}>• {benefit}</li>
                            ))}

                        </ul>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Dashboard;