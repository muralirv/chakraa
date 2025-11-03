const express=require('express');
const router=express.Router();
const {login,addUsers,getAll,getId,putData,deleteData,getIdMarks,getOverAll,getEachSubjectMark}=require('../controller/userController.js');
const {userMiddleware}=require('../middleware/userMiddleware.js');
const { isAdmin } = require('../middleware/isAdmin.js');
const {upload}=require('../config/fileHandling.js');

router.post('/login',login);

router.post('/adduser',userMiddleware,isAdmin,upload.single('file'),addUsers);

router.get('/user',userMiddleware,getAll);

router.get('/user/:id',userMiddleware,getId);

router.put('/user/:id',userMiddleware,upload.single('file'),putData);

router.delete('/user/:id',userMiddleware,isAdmin,deleteData);

router.get('/student/:id/marks',userMiddleware,getIdMarks);

router.get('/student/topfive/:id',userMiddleware,getOverAll);

router.get('/student/subject/topfive/:id',userMiddleware,getEachSubjectMark);


module.exports=router;

