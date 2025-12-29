import {useEffect, useState} from "react";
import axios from "axios";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom";

let AddProduct = () => {


        let navigate=  useNavigate()

    useEffect(() => {

        if(!localStorage.getItem('token')){
            navigate('/login')
        }

    }, []);

    let [obj, setObject] = useState({
        name: '',
        category: '',
        price: '',
        brand: '',
        stock: '',
        image: ''
    });

    let buttonClick = async () => {
        let fd = new FormData();
        fd.append('name', obj.name);
        fd.append('category', obj.category);
        fd.append('price', obj.price);
        fd.append('brand', obj.brand);
        fd.append('stock', obj.stock);
        fd.append('image', obj.image);

        try{
            await axios.post("http://localhost:3000/addProduct", fd,{headers: {'authorization': 'Bearer '+ localStorage.getItem('token')}});
            toast.success("Product Added");
            setObject({
                name: '',
                category: '',
                price: '',
                brand: '',
                stock: '',
                image: ''
            })
        }
        catch(err){
            console.log(err);
            toast.error(err.response.data);
        }


    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 mt-10">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">
                    Add New Product
                </h2>

                <div className="space-y-4">

                    <input
                        type="text"
                        placeholder="Product Name"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                        onChange={(e) => setObject({ ...obj, name: e.target.value })}
                    />

                    <input
                        type="text"
                        placeholder="Category"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                        onChange={(e) => setObject({ ...obj, category: e.target.value })}
                    />

                    <input
                        type="number"
                        placeholder="Price"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                        onChange={(e) => setObject({ ...obj, price: e.target.value })}
                    />

                    <input
                        type="text"
                        placeholder="Brand"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                        onChange={(e) => setObject({ ...obj, brand: e.target.value })}
                    />

                    <input
                        type="file"
                        className="w-full p-2 border rounded-lg cursor-pointer bg-gray-50"
                        onChange={(e) => setObject({ ...obj, image: e.target.files[0] })}
                    />

                </div>

                <button
                    onClick={buttonClick}
                    className="w-full mt-6 bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-lg shadow-lg transition duration-300 cursor-pointer"
                >
                    Add Product
                </button>

            </div>
        </div>
    );
};

export default AddProduct;
