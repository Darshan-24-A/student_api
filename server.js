const http=require("http")
const url=require("url")
let menu=[
    {id:1,name:"Darshan A",age:20,branch:"ISE"},
    {id:2,name:"R S Prathvir",age:22,branch:"ISE"},
  
    
]
const server=http.createServer((req,res)=> {
    console.log("this is url",req.url);
    const parsedUrl=url.parse(req.url,true)
    console.log("parsed url",parsedUrl);
    const path=parsedUrl.pathname
    const method=req.method
    res.setHeader("Content-Type","application/json")
    if(method==="GET" && path==="/students"){
        res.writeHead(200)
        res.end(JSON.stringify(menu))
    }
    if(method==="POST" && path==="/students"){
        let body=""
        req.on("data",(chunk)=>{
            body+=chunk.toString()
            
        })
        req.on("end",()=>{
            const newItem=JSON.parse(body)
            newItem.id=menu.length+1
            menu.push(newItem)
            res.writeHead(201)
            res.end(JSON.stringify(newItem))
        })
    }
    else if(method==="PUT" && path.startsWith("/students/")){
        const id=parseInt(path.split("/")[2])
        let body=""
        req.on("data",(chunk)=>{
            body+=chunk.toString();
            
        })
        req.on("end",()=>{
            const updatedItem=JSON.parse(body)
            const index=menu.findIndex(item=>item.id===id)
            if(index!==-1){
                menu[index]=updatedItem
                res.writeHead(200)
                res.end(JSON.stringify(updatedItem))
            }
            else{
                res.writeHead(404)
                res.end(JSON.stringify({error:"Item not found"}))
            }
        })
    }
    else if(method==="DELETE" && path.startsWith("/students/")){
        const id=parseInt(path.split("/")[2])
        const index=menu.findIndex(item=>item.id===id)
        if(index!==-1){
            menu.splice(index,1)
            res.writeHead(200)
            res.end(JSON.stringify({message:"Item deleted"}))
        }
        else{
            res.writeHead(404)
            res.end(JSON.stringify({error:"Item not found"}))
        }
    }
})

server.listen(3001,()=>{
    console.log("server is running on port 3001");
}) 