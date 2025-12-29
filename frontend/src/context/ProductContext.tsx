import {createContext, useState} from "react";

let MyProductContext = createContext()

let ProductContext=({children})=>{


    let [allRecords, setAllRecords]=useState([])
    let [token, setToken]=useState("")
    let [username, setUsername]=useState("")

    return (


        <>


            <MyProductContext.Provider value={{
                    allRecords,
                    setAllRecords,

                    token,
                    username,
                    setUsername,
                    setToken,

            }}>
                {children}
            </MyProductContext.Provider>



        </>

    )






}
export default ProductContext
export {MyProductContext}