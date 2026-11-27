const express= require('express');
const app =express();
app.get('/home',(req,res)=>{
    res.json({messsage:'OK'})
})
app.listen(3000,()=>{
    console.log("started the server");
})