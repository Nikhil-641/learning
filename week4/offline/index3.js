// Middlewares
/*
Express is a series of middlewares fn calls
Middleware fns have access to req,res ans nextmiddleware fn in the request response cycle
it can perform
1 ecexute any code
2 make changes to req res cycle
3 end req res cycle
4 call next middleware fn
Middlewares can reused again and again
*/
const express=require ('express');
const app=express();
app.use(express.json());


// without middlewares
// function isOldEnough(age){
//     // if(age>=14)return true;
//     // else return false;
//     return age>=14;
// }
// app.get("/ride1",(req,res)=>{
//     if(isOldEnough(req.query.age))
//         res.json({msg:"You have successfully entered ride1"})
//         else
//         res.status(411).json({msg:"You are not allowed"})
// })
// app.get("/ride2",(req,res)=>{
//     if(isOldEnough(req.query.age))
//         res.json({msg:"You have successfully entered ride1"})
//         else
//         res.status(411).json({msg:"You are not allowed"})
// }) 
// with middlewares 
function isOldEnoughMiddleware(req,res,next){
    if(req.query.age>=14) next();
    else res.status(411).json({msg:"You are not allowed"})
}
app.get("/ride1",isOldEnoughMiddleware,(req,res)=>{
        res.json({msg:"You have successfully entered ride1"})
})
app.get("/ride2",isOldEnoughMiddleware,(req,res)=>{
        res.json({msg:"You have successfully entered ride2"})
}) 
// or you can use
app.use(isOldEnoughMiddleware);
// applied on all middlewares below it 

app.listen(3000);