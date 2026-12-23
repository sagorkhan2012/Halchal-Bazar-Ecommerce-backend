const express = require('express')
const _ = express.Router()
const Registration = require('./auth/registration')
const Login = require('./auth/login')

_.use('/authentication',Registration)
_.use('/authentication',Login)



module.exports=_


