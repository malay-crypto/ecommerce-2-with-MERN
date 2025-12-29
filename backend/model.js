let mongoose=require('mongoose')
const {model} = require("mongoose");
let ProductSchema=new mongoose.Schema(
    {
        name: String,
        category: String,

        price: Number,
        image: String,
        brand: String,
        stock: Number,
    })

let UserSchema=new mongoose.Schema(
    {
        username: String,
        password: String,
        googleId: String,


    })

let Product=mongoose.model('Product',ProductSchema,'product')
let User=mongoose.model('User',UserSchema,'user')
module.exports={Product,User}