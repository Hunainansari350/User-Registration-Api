import mongoose from 'mongoose';

const ConnectDB = async () => {
    try{
       await mongoose.connect("mongodb+srv://Admin:Admin@rolebasedcluster.iiibqfj.mongodb.net/?appName=RoleBasedCluster")
       console.log("Database Connect Successfully");
    }catch(err){
       console.log(err.message);
    }
}

export default ConnectDB;