const http = require("http");
http.get("/getserver",(req,res)=>{
    res.write("Hello this is my first server");
    res.end();
});
const port = 4000;
const server = http.createServer().listen(port,()=>{
    console.log(`Server is running on port,${port}`);
});
