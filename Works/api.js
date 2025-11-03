fetch(`https://poetrydb.org/title/Ozymandias/lines.json`)
.then((res)=>res.json()).then((data)=>console.log(data[0].lines))
.catch((err)=>console.log("Error: ",err.message));