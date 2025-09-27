const express=require('express');
let server=express();

server.get('/health',(req,res)=>{
    res.json("Ok,server is up and running ....");
});

server.get("/page",(request, response) => {
    response.sendFile("./page1.html",{root:__dirname});
});

server.get("/main",(request, response) => {
    response.sendFile("./main.html",{root:__dirname});
});

server.get("/kitchen",(request, response) => {
    response.sendFile("./kitchen.html",{root:__dirname});
});

server.get("/hall",(request, response) => {
    response.sendFile("./hall.html",{root:__dirname});
});

server.get("/bedroom",(request, response) => {
    response.sendFile("./bedroom.html",{root:__dirname});
});

server.get("/dining",(request, response) => {
    response.sendFile("./dining.html",{root:__dirname});
});


server.listen(7000,()=>{
    console.log("Server is started on port 7000");
});

