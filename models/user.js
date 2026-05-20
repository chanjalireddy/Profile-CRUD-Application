const mongodriver=require('mongoose')
mongodriver.connect("mongodb://localhost:27017/usertable");
const schema=mongodriver.Schema({
    username:String,
    email:String,
    image:String
})
module.exports= mongodriver.model('user',schema) 