const db=require('../db');
const logindata=(email)=>{
    return db.execute("SELECT * FROM users WHERE email=?",[email]);
}
module.exports=logindata;