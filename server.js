import express from 'express';

import bcrypt from "bcryptjs";


const app = express();

app.use(express.json());



//Api: http://localhost:5000/registration

app.post("/registration", async(req, res) => {
    const { username, useremail, userpass } = req.body;

     const salt = await bcrypt.genSalt(10);
    
    var hashpass = await bcrypt.hash(userpass,salt);
    
    
    var newuserData = {
        username,
        useremail,
        userpass: hashpass
    }
    
    return res.send(newuserData);
})


app.listen(5000, () => {
    console.log("Server is running successfully on port 5000");
})