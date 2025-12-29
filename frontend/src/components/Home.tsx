import { useContext, useEffect } from "react";
import { MyProductContext } from "../context/ProductContext.tsx";
import axios from "axios";

let Home = () => {
    let { allRecords, setAllRecords } = useContext(MyProductContext);

    useEffect(() => {
        console.log('home use effect....');
        let fetchData = async () => {
            let r = await axios.get("http://localhost:3000");
            setAllRecords(r.data);
        };
        fetchData();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 px-6 py-10 mt-14 -z-10">

            {/* Page Title */}
            <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
                🛒 Our Products
            </h1>

            {allRecords.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {allRecords.map((record) => (
                        <div
                            key={record._id}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
                        >
                            {/* Product Image */}
                            <div className="h-56 w-full flex items-center justify-center bg-gray-50">
                                <img
                                    src={`http://localhost:3000/uploads/${record.image}`}
                                    alt={record.name}
                                    className="h-48 w-full  object-contain hover:scale-105 transition duration-300"
                                />
                            </div>

                            {/* Product Details */}
                            <div className="p-5">
                                <h3 className="text-lg font-semibold text-gray-800 truncate">
                                    {record.name}
                                </h3>

                                <p className="text-sm text-gray-500 mt-1">
                                    {record.brand} • {record.category}
                                </p>

                                <p className="text-xl font-bold text-green-600 mt-3">
                                    ₹{record.price}
                                </p>

                                <p className="text-sm text-gray-600 mt-1">
                                    Stock: {record.stock}
                                </p>

                                {/* Action Button */}
                                <button className="mt-4 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <h2 className="text-center text-xl text-gray-500">
                    No products found 😔
                </h2>
            )}
        </div>
    );
};

export default Home;
