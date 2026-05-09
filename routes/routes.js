const express = require('express')
const router = express.Router()
const contrl  = require("../controllers/cntrl")



router.get("/hello",contrl.hello)
router.post('/adminregister', contrl.registerAdmin)

module.exports=router