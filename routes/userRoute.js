const express=require('express')
const app=express()
const router=express.Router()
router.use(express.json())
const dataset=[{"id":1,"imagename":"arun","imageurl":"asdfghjkl","imagedetails":"image of a person"},
    {"id":2,"imagename":"garden","imageurl":"qwertyuiop","imagedetails":"image of variety flowers"},
    {"id":3,"imagename":"galaxy","imageurl":"zxcvbnm","imagedetails":"image of a planetes"},
]

router.get("/",(req,res)=>{
    res.send(dataset)
})

router.post("/insert",(req,res)=>{
    console.log(req.body)
    dataset.push(req.body)
    res.send(dataset)
})
router.put("/update/:id",(req,res)=>{
    const id=parseInt(req.params.id)
    const index=dataset.findIndex(item=>item.id === id)
    if(index!==-1){
        dataset[index]=req.body
        res.send(dataset)
    }else{
        res.send("data not found")
    }
})
router.delete("/delete/:id",(req,res)=>{
    const id=parseInt(req.params.id)
    const index=dataset.findIndex(item=>item.id === id)
    if(index!==-1){
        dataset.splice(index,1)
        res.send(dataset)
    }else{
        res.send("data not found")
    }

})


module.exports=router