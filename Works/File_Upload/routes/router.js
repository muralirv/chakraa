const router=require('express').Router();
const {FileUpload,getFile}=require('../controller/fileController.js');
const {upload}=require('../config/FileHandling.js');
const path=require('path');

router.post('/upload',upload.single('file'),FileUpload);

router.get('/upload/:id',getFile);

module.exports=router;