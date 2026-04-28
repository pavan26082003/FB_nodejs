
require('dotenv').config()

const express=require('express')

const app=express()

const multer = require('multer')



app.use(express.json())



const uploadFile=require("../services/storage.service")
const upload=multer({storage:multer.memoryStorage()})
const postModel=require('../models/post.model')





app.get('/',(req,res)=>{

    res.send('Working properly')
})



app.get('/posts', async (req,res)=>{

    const posts=  await postModel.find()

    // res.send('posts')

    return res.status(201).json({
    msg: "post created" , posts
})
})



app.post('/create-post', upload.single("image"), async (req, res) => {

    if (!req.file) {
        return res.status(400).json({ msg: "Image is required" })
    }

    const result = await uploadFile(req.file.buffer)

    console.log(result)

    const post = await postModel.create({
        image: result.url,   // ✅ fix below
        caption: req.body.caption
    })

    return res.status(201).json({ msg: 'post created', post })
})








module.exports=app