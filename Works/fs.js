const fs=require("fs");

if(!fs.existsSync("./logs")){
    fs.mkdir("./logs",(err)=>{
        if(err) console.log(err);
        else console.log("logs directory created");
    });
}

fs.writeFile("./logs/log1.txt","This is a log file",(err)=>{
    if(err) console.log(err);
    else console.log("log1.txt created");
});

// fs.appendFile("./logs/log1.txt","\nAppending new log data",(err)=>{
//     if(err) console.log(err);
//     else console.log("Data appended to log1.txt");  
// });

if(fs.existsSync("./logs/log1.txt")){
    fs.readFile("./logs/log1.txt","utf-8",(err,data)=>{
        if(err) console.log(err);
        else console.log("Content of log1.txt:\n",data);
    }); 

}
if(fs.existsSync("./logs/log1.txt")){
    fs.unlink("./logs/log1.txt",(err)=>{   
        if(err) console.log(err);
        else console.log("log1.txt deleted");
    });
}

// if(fs.existsSync("./logs")){
//     fs.rmdir("./logs",(err)=>{
//         if(err) console.log(err);
//         else console.log("logs directory deleted");
//     });
// }