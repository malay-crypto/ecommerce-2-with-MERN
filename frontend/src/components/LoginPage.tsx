import {useContext, useState} from "react";
import axios from "axios";
import {Link, useNavigate} from "react-router-dom";
import {toast} from "react-toastify";
import {MyProductContext} from "../context/ProductContext.tsx";

let LoginPage=()=>{

    let [obj,setObj]=useState({username:'',password:''})
    let {setToken,setUsername } = useContext(MyProductContext);
     let navigate= useNavigate()

    let loginButtonClick=async ()=>{

        try{

            let r= await   axios.post('http://localhost:3000/login',obj)
            console.log(r.data);
            localStorage.setItem('token',r.data.token);
            localStorage.setItem('username',r.data.username);
            setUsername(r.data.username);
            setToken(r.data.token);
            navigate('/');
           toast.success("Login successful");

        }
        catch(err){
            console.log(err);
            toast.error(err.response.data);
        }

        setObj({username:'',password:''})

    }

    return (

        <>

            <div className='flex items-center justify-center w-screen h-screen'>

                <div className='flex flex-col items-center justify-center p-5'>
                    <h1 className='mb-7 font-bold text-4xl'>Login Page</h1>

                    <input type='text' className='border-b' placeholder='enter username' onChange={(e)=>setObj({...obj,username:e.target.value})}/>
                    <input type='text' className='border-b' placeholder='enter password' onChange={(e)=>setObj({...obj,password:e.target.value})}/>

                    <button className='mb-7 cursor-pointer p-5 bg-amber-500' onClick={loginButtonClick}>Login</button>
                    <h3>New User? sign up Here</h3>
                    <Link to='/signup'>sign up</Link>
                </div>

            </div>
        </>



    )




}

export default LoginPage;