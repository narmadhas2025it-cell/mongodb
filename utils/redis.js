const {createClient}=require('redis')
const express=require('express')
const app=express()
const port=4000
app.use(express.json())


const client = createClient({
    username: 'default',
    password: process.env.REDISPASS,
    socket: {
        host: process.env.REDISHOST,
        port:process.env.REDISPORT 
    }
});

client.on('error', err => console.log('Redis Client Error', err));



// client.on('error', err => console.log('Redis Client Error', err));

app.post('/api/addtodo',async(req,res)=>{
     //name,id
     await client.set('name',req.body.name)
     res.json({msg:"todo created"})
})

app.get('/api/gettodo',async(req,res)=>{
    let value=await client.get('name')
    res.json(value)
})

app.listen(port,async()=>{
    await client.connect()
    console.log(`test server is running on port ${port}`)
})






// async function useredis(){
     
//     await client.connect();
//     await client.set('name', 'narmadha');
//     const value = await client.get('name');
//     console.log(value);

// }

// useredis();
