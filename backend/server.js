require('dotenv').config()
let mongoose=require('mongoose')

let con=async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected DB:", mongoose.connection.name)

        console.log('MongoDB Connected')

    }
   catch(err){
        console.log(err)
   }


}

module.exports={con}