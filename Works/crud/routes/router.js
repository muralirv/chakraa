const express = require('express');
const mysql=require('mysql2');
const router=express.Router();

const {postMethod,getMethod,deleteMethod,putMethod}=require(`../controllers/controller.js`);


router.use(express.json());
router.post('/students/add',postMethod);
router.put('/students/update/:name',putMethod);
router.delete('/students/delete/:name',deleteMethod);
router.get('/students',getMethod);


module.exports= router;