const express = require('express');
const app = express()


const PORT =8080;

app.get("/",(req,res)=>{
      res.status(200).json({
        message : "Its working fine."
      })
})

app.post("/login",(req,res)=>{
    res.status(200).json({
        message : "Login successful."
    })
})

app.post("/register",(req,res)=>{
    res.status(200).json({
        message : "Registration successful."
    })
})


app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})