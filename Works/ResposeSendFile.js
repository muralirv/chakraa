const http=require('http');
const fs=require('fs');
let path='./doc/';

const server=http.createServer((req,res)=>{
    res.setHeader('Content-Type','text/html');
    console.log(req.url);
    if(req.url=='/')
    {
        path+='index.html';
        res.statusCode=200;
    }
    else if(req.url=='/home')
    {
        res.statusCode=301;
        res.setHeader('Location','/');
        res.end();
    }
    else if(req.url=='/about')
    {
        path+='about.html';
        res.statusCode=200;
    }
    else if(req.url=='/join')
    {
        path+='join.html';
        res.statusCode=200;
    }
    else
    {
        path+='404.html';
        res.statusCode=404;
    }

    fs.readFile(path,(err,data)=>{
        if(err)
        {
            console.log(err);
            res.end
        }
        else
        {
            res.end(data);
        }
    });
});

server.listen(3000,()=>{
    console.log('Server running at http://localhost:3000/');
}); 