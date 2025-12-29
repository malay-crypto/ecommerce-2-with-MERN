
import './App.css'
import Home from "./components/Home.tsx";
import {Route, Routes} from "react-router-dom";
import AddProduct from "./components/AddProduct.tsx";
import MenuBar from "./components/MenuBar.tsx";
import LoginPage from "./components/LoginPage.tsx";
import SignUp from "./components/SignUp.tsx";
import {ToastContainer} from "react-toastify";
import {useContext} from "react";
import {MyProductContext} from "./context/ProductContext.tsx";


function App() {

    let {token,username } = useContext(MyProductContext);

  return (
    <>
    <ToastContainer />
        <MenuBar/>

      <Routes>


          <Route path="/" element={<Home/>} />
          <Route path='/addProduct' element={<AddProduct/>} />
          <Route path='/login' element={<LoginPage/>} />
          <Route path='/signup' element={<SignUp/>} />

      </Routes>

    </>
  )
}

export default App
