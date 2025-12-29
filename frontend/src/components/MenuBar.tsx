import {Link} from "react-router-dom";
import {useContext} from "react";
import {MyProductContext} from "../context/ProductContext.tsx";

let MenuBar=()=>{

    let {token,username,setToken,setUsername } = useContext(MyProductContext);

    let logout=()=>{

        localStorage.removeItem("token");
        localStorage.removeItem("username");
        setUsername("");
        setToken("");
    }

    return (


        <>

        <div className="flex justify-between items-center fixed z-20 top-0 left-0 right-0 shadow h-14 p-5 mb-7 bg-amber-950 text-white">
            <div className="flex items-center">
                Logo
            </div>

            <div className="flex items-center justify-center space-x-5">

                <Link to='/'>Home</Link>
                <Link to='/addProduct'>Add Product</Link>

                {
                    token?<button onClick={logout} className='cursor-pointer'>Logout</button>:  <Link to='/login'>Login</Link>
                }



            </div>

        </div>
        </>


    )





}

export default MenuBar;