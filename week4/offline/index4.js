/*
    RATE LIMITER
    REQUEST COUNT
    ERROR HANDLING MIDDLEWARE AND ERROR COUNTER
    LOG INCOMING REQUEST
*/


const express = require ('express');
const app=express();

let requestCount=0;
let errCount=0;

let noOfRequestsPerUser={};
setInterval(()=>{
    noOfRequestsPerUser={};
},1000)

//count total no of requests
app.use((req,res,next)=>{
    requestCount++;
    next();
})
//rate limiter for a user whose user id is given in headers
app.use((req,res,next)=>{
    const userID=req.headers["userId"];
    if(noOfRequestsPerUser[userID]){
        noOfRequestsPerUser[userID]++;
        if(noOfRequestsPerUser[userID]>5)res.status(411).send("rate limited wait some time")
        else next();
    }
    else{
        noOfRequestsPerUser[userID]=1;
        next();
    }
})

//log incoming requests
app.use((req,res,next)=>{
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
})


/*
    /////////////////////
    /////////////////////
    /////////////////////
    ALL ROUTES SHOULD BE WRITTEN HERE BEFORE ERROR HANDLING MIDDLEWARE
    /////////////////////
    /////////////////////
    /////////////////////
*/


//error handling middlewares => must be at last 
app.use((err,req,res,next)=>{
    res.statues(404).send("error occured");
    errCount++;
})




// EXTENDS IT WILL HELP ME TO INHERIT THE MASTER DIRECTORY INTO THE CHILD