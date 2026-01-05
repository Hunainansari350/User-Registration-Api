import mongoose from 'mongoose';

const UserSchema = mongoose.Schema({
    username:{
         type:String,
    },
    useremail:{
        type:String,
        unique:true
    },
    userpass:{
        type:String
    }

})
var userData = mongoose.model("user",UserSchema);
export default userData;