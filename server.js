const app=require('./app');


app.listen(5000,(err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log('Server is running on port 5000');
})