const {User}=require('../models/fileModel.js')

const FileUpload=async(req,res)=>{
    const file=req.file;
    if(!file){
        return res.status(400).send("No file uploaded");
    }
    const result= await User.create({fileName:file.originalname,filePath:file.path})
    res.status(200).send({message:"File uploaded successfully",data:result});
}

const getFile=async(req,res)=>{
    const id=parseInt(req.params.id);
    const fileRecord=await User.findByPk(id);   
    if(!fileRecord){
        return res.status(404).send("File not found");
    }
    res.download(fileRecord.filePath,fileRecord.fileName);
}

module.exports={FileUpload,getFile };