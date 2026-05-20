const express=require('express');
const { models } = require('mongoose');
const path=require('path');
const userModel=require('./models/user')

const app=express();

app.use(express.json())
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");

app.get('/',(req,res)=>{
    res.render("index")
})
app.get('/read',async(req,res)=>{
    let userdetails= await userModel.find()
    console.log(userdetails);
    res.render("read",{users:userdetails})
    
})
app.get('/edit/:id',async(req,res)=>{
    let userinfo= await userModel.findOne({_id:req.params.id})
    console.log(userinfo);
    res.render("edit",{user:userinfo})
    
})


app.post('/create',async (req,res)=>{
    let {name,gmail,img}=req.body;
    /*userModel.create(
        {
            username:req.body.name,
            email:req.body.gmail,
            image:req.body.img
        }
    )
        */
    let createdUser=await userModel.create({
        username:name,
        email:gmail,
        image:img
    })
    res.redirect("/read")



    
})

app.post('/update/:iid',async(req,res)=>{
    let {names,gmaill,imgg}=req.body;
    console.log("updated",names,gmaill,imgg);
    const result=await userModel.findOneAndUpdate({_id:req.params.iid},{"username":names,"email":gmaill,"image":imgg},{new:true});
    
    res.redirect('/read')
})

app.get('/delete/:id',async(req,res)=>{
    let aw=await userModel.findOneAndDelete({"_id":req.params.id});
    console.log(aw ,"delete success");
    res.redirect('/read');

})

app.listen(4400);