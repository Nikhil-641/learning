/* Hospital Management System
get     check no of kidneys
post       add a kidney
put         replace a kidney make it healthy
delete      remove a kidney
*/

const express=require("express");
const app=express();


// to able to pass and get json body on your server 
app.use(express.json());

/*
this is our default state 
this is what we have seeded our database with
*/
// arr of object 
// const kidneys=[{kidney:1,healthy:true},{kidney:2,healthy:true}]
// object single user 
const user={name:"John",
    kidneys:[{healthy:false}]
}
// arr of objects users 
const users=[{name:"John",
    kidneys:[{healthy:false}]
}]

app.get("/",function(req,res){
    const johnkidneys=users[0].kidneys;
    const noOfKidneys=johnkidneys.length;
    // console.log(johnkidneys)
    let noOfHealthyKidneys=0;
    for(let i=0;i<johnkidneys.length;i++){
        if(johnkidneys[i].healthy) noOfHealthyKidneys++;
    }
    noOfUnhealthyKidneys=noOfKidneys-noOfHealthyKidneys;
    res.json({noOfKidneys,
        noOfHealthyKidneys,
        noOfUnhealthyKidneys
    });
})
// take input ishealthy and add a kidney 
app.post("/",function(req,res){
    const isHealthy=req.body.isHealthy;
    users[0].kidneys.push({healthy:isHealthy});
    res.json({msg:"Done!"})
})
// make all kidneys healthy 
app.put("/",function(req,res){
    
    for(let i=0;i<users[0].kidneys.length;i++){
        users[0].kidneys[i].healthy=true;
    }
    res.json({})
})
// remove all unhealthy kidneys 
app.delete("/",function(req,res){
    // return 411 worng input if no unhealthy kidneys
    if(isAtleastOneUnhealthyKidney()){
        const newKidneys=[];
        for(let i=0;i<users[0].kidneys.length;i++){
            if(users[0].kidneys[i].healthy){
                newKidneys.push({healthy:true});
            }
        }
        users[0].kidneys=newKidneys;
        res.json({});
    }
    else{
        res.status(411).json({ msg:"you have no bad kidneys"});
    }
})
function isAtleastOneUnhealthyKidney(){
    let atleastOneUnhealthyKidney=false;
    for(let i=0;i<users[0].kidneys.length;i++){
        if(users[0].kidneys[i].healthy == false){
            atleastOneUnhealthyKidney=true;
            break;
        }
    }
    return atleastOneUnhealthyKidney;
}

app.get("/file/:filename",function(req,res){
    // wildcard
    let filename=req.params.filename;
    res.json({msg:filename})
    });

app.listen(3000);