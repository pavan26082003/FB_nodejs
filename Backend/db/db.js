
const mongoose=require("mongoose")



async function connectDB() {

    await mongoose.connect("mongodb+srv://pavankiran26082003_db_user:pavan26082003@cluster0.vzfel04.mongodb.net/FB")
    console.log('connected to DB') // here db name is FB
    
}


module.exports=connectDB