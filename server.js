const express = require('express');
const app = express();
const port = 7000;

app.get("user:id",(req,res)=>{
    
})
// delete all uset details at the time
app.delete("/user/:id",(req,res)=>{
    cons
    
    const userId = req.params.id;       
    res.send(`User with ID ${userId} has been deleted.`);
}
);
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
}

);
    res.send("Hello this is my first server");
app.get("/getserver",(req,res)=>{
    res.send("Hello this is my first server");
});   
