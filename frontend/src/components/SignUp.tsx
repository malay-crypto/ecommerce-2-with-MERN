import {useState} from "react";
import axios from "axios";
import {Link} from "react-router-dom";

let SignUp=()=>{



    let [obj,setObj]=useState({username:'',password:''})


    let signUpButtonClick=async ()=>{

        await axios.post('http://localhost:3000/signup',obj)
        setObj({username:'',password:''})

    }

    return (

        <>

            <div className='flex items-center justify-center w-screen h-screen'>

                <div className='flex flex-col items-center justify-center p-5'>
                    <h1 className='mb-7 font-bold text-4xl'>Sign Up</h1>

                    <input type='text' className='border-b' placeholder='enter username' onChange={(e)=>setObj({...obj,username:e.target.value})}/>
                    <input type='text'  className='border-b'  placeholder='enter password' onChange={(e)=>setObj({...obj,password:e.target.value})}/>

                    <button className='mb-7 cursor-pointer p-5 bg-amber-500'  onClick={signUpButtonClick}>Sign Up</button>
                    <h3>Already signed up? Login Here</h3>
                    <Link to='/login'>Login</Link>
                </div>

            </div>
        </>



    )







}

export default SignUp;