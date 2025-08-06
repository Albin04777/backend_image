const express=require('express')
const app=express()
const port=3000
const userRoute=require('./routes/userRoute')
app.use('/api',userRoute)


app.listen(port,()=>{
    console.log(`App is listening at port ${port}`)
})