import express from "express"
import Redis from "ioredis"

const PORT = process.env.PORT || 3000;

const app = express();
const redis = new Redis({
    port : process.env.REDIS_PORT || 6379,
    host: process.env.REDIS_HOST || "redis",    
})

redis.on("connect",()=>{
    console.log("connected to redis")
})

redis.on("error",(error)=>{
    console.log("Error connecting to the redis", error.message)
})

app.get("/",async(req,res)=>{
    await redis.incr("hits")
    const hits = await redis.get("hits")
    res.send(`CI/CD auth service.Hits ${hits}`)
})

app.listen(PORT,()=>{
    console.log(`app is listening on port ${PORT}`)
})