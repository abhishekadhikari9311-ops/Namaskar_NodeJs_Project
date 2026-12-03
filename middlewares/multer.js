const multer=require("multer")

const storage=multer.diskStorage({
    destination:function (req,file,cb) {
        cb(null,"uploads")
    },
    filename:function (req,file,cb) {
        // console.log(file,"file");
        
    const uniqName=Date.now()+"--"+Math.round(Math.random()*1000)
    cb(null,uniqName+"-"+file.originalname)
    }
})

const upload=multer({storage})

module.exports=upload