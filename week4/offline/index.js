const express=require ("express");
const app=express();
function sum(n){
    let s=0
    for(let i=1;i<=n;i++)s+=i;
    return s;
}
app.get("/",function(req,res){
    const n=req.query.n;
    let ans=sum(n);
    res.send("hi sum upto n is: "+ans);
})
app.listen(3000);