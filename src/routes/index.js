'use strict'

const express = require('express')
const router = express.Router()



router.use('/v1/api', require('./access'))


// //init routes
// router.get('/', (req, res, next) => {
//     return res.status(200).json({
//         message: 'Welcome Minmin'
//     })
// })
// //handling error

module.exports = router