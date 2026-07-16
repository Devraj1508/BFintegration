const express=require("express");
const notesmodel = require("./models/notesmodel");
const app=express();
const path=require("path")
const cors=require("cors")


app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname,"../public")))

//post
app.post("/api/notes", async(req,res)=>{
    const {title,description}=req.body
    
    const notes=await notesmodel.create({
       title,description
    })
    res.status(200).json({
        message:"message is posted sucessfuly",
        notes
    })
})
//get
app.get("/api/notes",async(req,res)=>{
    const notes=await notesmodel.find()
    res.status(200).json({
        message:"message fetched sucessfuly",
        notes
    })
})
//delete
app.delete("/api/notes/:id",async(req,res)=>{
    const id=req.params.id
    console.log(id)
    await notesmodel.findByIdAndDelete(id)
    res.status(200).json({
        message:"message is deleted sucessfuly"
    })
})
//fetch
app.patch("/api/notes/:id",async(req,res)=>{
    const id=req.params.id
    console.log(id)
    const {title,description}=req.body
    await notesmodel.findByIdAndUpdate(id,{title,description})
    res.status(200).json({
        message:"message is updated sucessfuly"
    })
})

app.use("*name",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","index.html"))
})

module.exports=app











