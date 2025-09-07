const mongoose = require('mongoose')


const connectdb = ()=>{
    try {
        mongoose.connect(process.env.MONGOURL)
        console.log('connected to mongodb')
    } catch (error) {
        console.log('unable to connect mongodb')
    }
}

module.exports = connectdb;