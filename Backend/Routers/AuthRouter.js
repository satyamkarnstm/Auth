const Signup =require("../Controller/signup")
const Login= require("../Controller/login")
const { model } = require("mongoose")
const { signValidation, loginValidation } = require("../Middleware/AuthValidation")

const router= require('express').Router()

router.post('/signup',signValidation, Signup)

router.post('/login',loginValidation, Login)

module.exports=router