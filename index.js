const http = require('http')
const fs = require("fs")

const server = http.createServer((req,res)=>{
    if(req.url === "/"){
        res.write("home page")
        res.end()
    }else if(req.url === "/users"){
        res.write("user page")
        res.end()
    }
    res.end()
})

server.listen(3003, ()=> console.log("servering"))