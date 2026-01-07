import express from 'express';

import bcrypt from "bcryptjs";

//Database-----------

import ConnectDB from './Db/ConnectDB.js';

//Model-------------

import userData from './Model/Model.js';


const app = express();

app.use(express.json());



//Api: http://localhost:5000/registration

app.post("/registration", async (req, res) => {
    const { username, useremail, userpass } = req.body;

    const salt = await bcrypt.genSalt(10);

    var hashpass = await bcrypt.hash(userpass, salt);

    if (!username || !useremail || !userpass) {
        return res.send("All fields need to fill");
    }

    var newuserData = {
        username,
        useremail,
        userpass: hashpass
    }

    await userData.create(newuserData);

    return res.send(newuserData);
})

//Api: http://localhost:5000/Login

app.post("/Login", async (req, res) => {
    const { useremail, userpass } = req.body;

    if (!useremail || !userpass) {
        return res.send("Kindly fill out the properties");
    }
    var userAvail = await userData.findOne({ useremail });

    if (!userAvail) {
        return res.send("Something went wrong");
    }

    var DB_PASS = userAvail.userpass;

    var ValidOrNot = await bcrypt.compare(userpass, DB_PASS);

    if (!ValidOrNot) {
        return res.send("Something went wrong");
    }

    return res.send("Account Login Successfully");
})

app.listen(5000, () => {
    ConnectDB();
    console.log("Server is running successfully on port 5000");
})