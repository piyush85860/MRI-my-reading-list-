const mysql=require("mysql2");
const dotenv=require("dotenv");
const db=mysql.createPool({
    host:"localhost",
    user:"root",
    password:"Piyush@123",
    database:"goodread"
})

module.exports=db.promise();
