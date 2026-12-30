const express = require('express')
const app = express()

app.get("/",(req,res)=>{
    res.send("HOME API")
})
app.listen(3000,"0.0.0.0",()=>{
    console.log("server started");
})