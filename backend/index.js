require('dotenv').config();
const express = require('express');
let cors=require('cors')
const app = express();
app.use(express.json());
app.use(cors());



const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

let bcrypt = require('bcrypt')
let jsonwebtoken = require('jsonwebtoken');

let models= require('./model')

let {Product,User}=models;
let {con}=require('./server')

con()
app.use('/uploads',express.static('uploads'));

app.listen(3000,()=>{
    console.log('server started')
})


app.get('/',  async (req,res)=>{

    let r= await Product.find({})
    res.send(r)
})

let isAuthenticated =  (req,res,next)=>{

    const secret = process.env.JWT_SECRET
    // Get the token from the Authorization header (standard practice: "Bearer TOKEN")
    console.log('headers : ',req.headers)
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Extract the token part

    // If no token is provided, return 401 Unauthorized
    if (!token) {
        return res.status(401).send( 'Authentication token required' );
    }

    // Verify the token
    jsonwebtoken.verify(token, secret, (err, decodedPayload) => {
        // If verification fails (e.g., invalid signature, expired token), return 403 Forbidden
        if (err) {
            return res.status(403).send( 'Invalid or expired token' );
        }

        // If valid, attach the decoded user payload to the request object for use in other routes
        req.user = decodedPayload;
        next(); // Proceed to the next middleware or route handler
    })

}

app.post('/addProduct',  isAuthenticated, upload.single('image'),async (req,res)=>{

  try{

      console.log('file=',req.file)
      console.log('body=',req.body)


      await Product.create({...req.body,image:req.file.filename})
      console.log('file saved')
      res.send('product added')

  }
  catch(err){
      console.log(err)
  }

})

app.post('/signup', async (req,res)=>{

    console.log('sign up body=', req.body)

    try{
        let hashed_password=await bcrypt.hash(req.body.password,10)
        await User.create({...req.body,password:hashed_password})
        res.status(200).send('login success')
    }catch(err){
        console.log(err)
        res.status(500).send('error')
    }




})


app.post('/login', async (req,res)=>{

    console.log('login body=', req.body)

    try{

        let r=await User.findOne({username:req.body.username})
        console.log('r=',r)
        if (r){

            let c=await bcrypt.compare(req.body.password,r.password)
            console.log('c=',c)
            if(c){
                // Define the payload with user data
                const payload = {
                   username:req.body.username,

                };

// Define your secret key (keep this secure, e.g., in an environment variable)
                const secret = process.env.JWT_SECRET; // "your-256-bit-secret"

// Sign the token with an expiration time of 1 hour
                const token = jsonwebtoken.sign(payload, secret, { expiresIn: '1h' })

                res.status(200).send({token:token,username:req.body.username,message:'login success'})
            }
            else{
                res.status(400).send('invalid password')
            }

        }
        else
        {
            res.status(400).send('invalid username ')
        }

    }catch(err){
        console.log(err)
        res.status(500).send('error')
    }
})

