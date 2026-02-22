const db=require('../db');
const registerdata=(username,email,password_hash,full_name,bio)=>{
    return db.execute("INSERT INTO users(name,email,password,full_name,bio) VALUES(?,?,?,?,?)",[username,email,password_hash,full_name,bio]);
}

module.exports=registerdata;