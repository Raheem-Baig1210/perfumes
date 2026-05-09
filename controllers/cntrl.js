const express = require('express')
const {responseGenerator, hashpassword, comparepassword, generateTokens} = require("../utils/utils")
const adminMdl = require('../model/admin')

const hello = (req,res)=>{
    res.send("Hello Kareem bhai, zara diet plan likh ke dio mama...!!!")
}


const registerAdmin = async(req,res)=>{
    try{
        const data = req.body;
        const {email}=data
        const existingAdmin = await adminMdl.findOne({ email})
        if(existingAdmin){
            let resp = responseGenerator(false, "Admin already exists...!!!")
            return res.status(400).json(resp);
        }
        const hashedp = await hashpassword(data.password)
        // console.log(hashedp)
        const updatedData = {...data, password:hashedp}
        const admin= new adminMdl(updatedData)
        await admin.save()
        let resp = responseGenerator(true, "Admin registered successfully...!!!", admin.id)
        res.status(200).json(resp)

    }
    catch(err){
        res.status(500).json({message:"Error while registering admin...!!!",error:err.message})
    }
}



module.exports={
    hello,
    registerAdmin,
}