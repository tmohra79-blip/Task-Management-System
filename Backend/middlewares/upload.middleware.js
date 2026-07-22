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
        const extName = path.extname(file.originalname).toLowerCase()
        const mimeType = ['.png', '.jpg', '.jpeg', '.pdf']
        if(mimeType.includes(extName)){
            return cb (null, true)
        }
        cb(new Error("Sorry, only uploading images or PDF files!"))
    }
})
module.exports = upload
