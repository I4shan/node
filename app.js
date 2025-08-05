const http = require('https')

const server = http.createServer((req,res)=>{
    if(req.url === '/'){
       res.end('welcome to our home page') 
    }
    
    if(req.url === '/about'){
        res.end('welcome to our about page')
    }
    
})

server.listen(5000);