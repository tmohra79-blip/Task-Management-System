const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null, 'uploads/')
    },
    filename: (req, file,cb)=>{
        const uniqueSuffix = Date.now() + '_' + Math.round(Math.random() * 1E9)
        cb(null, uniqueSuffix + path.extname(file.originalname))
    }
})
const upload = multer({
    storage: storage,
    limits:{fileSize:5 * 1024 * 1024},
    fileFilter:(req,file,cb)=>{
        const allowedTypes = /jpeg|jpg|png|pdf/;
        const extName = allowedTypes.test(path.extname(file.originalname).toLocaleLowerCase())
        const mimeType = allowedTypes.test(file.mimetype)
        if(extName && mimeType){
            return cb (null, true)
        }
        cb(new Error("Sorry, only uploading images or PDF files!"))
    }
})
module.exports = upload