const http = require("http")
const fs = require("fs")
const { log } = require("console")

const server = http.createServer((req,res)=>{

    if(req.url === "/" && req.method === "GET"){
        fs.promises.readFile("./index.html","utf-8")
            .then((data)=>{
                res.writeHead(200, {statusMessage : "Okay", "Content-Type" : "text/html"})
                res.write(data)
                res.end()
            })
            .catch((err)=>{
                console.log(err)
                res.end()
            })
    }
})

server.listen(3003, () => console.log("server runing"))

