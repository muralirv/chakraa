const jwt=require('jsonwebtoken');
const {Op,fn, col, literal}=require('sequelize');
const validator=require('validator');
const fs=require('fs');
const {sequelize,Marks,Subjects,Exams,User}=require('../models/combineModel');


const login=async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password)
        return res.status(400).json({message:"email and password are required"});
    const user=await User.findOne({where:{email:email,password:password}});
    if(!user){
        return res.status(401).json({message:"Invalid email or password"});
    }
    console.log(user);
    const token=jwt.sign(user.dataValues,'charkra_universal_techlabs_secret_key');
    return res.status(200).json({message:"Login successful",token:token,user:user});
};

const addUsers=async(req,res)=>{
    console.log(req.body);
    const {name,password,email,role,file}=req.body;
    
    if(validator.isEmpty(name))
        return res.status(400).json({message:"Name must be entered"});
    if(!validator.isEmail(email||''))
        return res.status(400).json({message:"Invalid email format"});
    if(!validator.isStrongPassword(password||'',{minLength:6,minLowercase:1,minUppercase:1,minNumbers:1,minSymbols:1}))
        return res.status(400).json({message:"Password is not strong enough"});
    if(!['admin','teacher','student'].includes(role))
        return res.status(400).json({message:"role must be either admin, teacher or student"});
    if(!req.file)
        return res.status(400).json({message:"Profile file is required"});
    
    await User.create({name:name,password:password,email:email,role:role,photoes:req.file.path})
    .then(user=>{
        return res.status(201).json({message:"User added successfully",userId:user.id});
    })
    .catch(err=>{
        return res.status(500).json({message:"Database error",error:err});
    });
};

const getAll=async(req,res)=>{
    if(req.decoded.role==='admin')
    {
        await User.findAll({where:{role:{[Op.ne]:'admin'}}})
        .then(users=>{
            return res.status(200).json({users:users});
        })
        .catch(err=>{
            return res.status(500).json({message:"Database error",error:err});
        });
    }
    else if(req.decoded.role==='teacher'){  
        await User.findAll({where:{role:'student'}})
        .then(users=>{
            return res.status(200).json({users:users});
        })
        .catch(err=>{
            return res.status(500).json({message:"Database error",error:err});
        });
    }
    else{
        return res.status(403).json({message:req.decoded});
    }
};

const getId=async(req,res)=>{
    const userId=parseInt(req.params.id);
    if(req.decoded.role==='admin')
    {
        await User.findOne({where:{id:userId,role:{[Op.ne]:'admin'}}})
        .then(user=>{
            return res.status(200).json({user:user});
        })
        .catch(err=>{
            return res.status(500).json({message:"Database error",error:err});
        });
    }
    else if(req.decoded.role==='teacher'){  
        await User.findOne({where:{id:userId,role:'student'}})
        .then(user=>{
            return res.status(200).json({user:user});
        })
        .catch(err=>{
            return res.status(500).json({message:"Database error",error:err});
        });
    }
    else{
        return res.status(403).json({user:req.decoded});
    }
};

const putData=async(req,res)=>{
    const userId=parseInt(req.params.id);
    const file=req.file;
    const {name,password,email,role}=req.body;
    
    console.log(name,password,email,role,file);
    if(validator.isEmpty(name||''))
        return res.status(400).json({message:"Name must be entered"});
    if(!validator.isEmail(email||''))
        return res.status(400).json({message:"Invalid email format"});
    if(!validator.isStrongPassword(password||'',{minLength:6,minLowercase:1,minUppercase:1,minNumbers:1,minSymbols:1}))
        return res.status(400).json({message:"Password is not strong enough"});
    if(!['admin','teacher','student'].includes(role))
        return res.status(400).json({message:"role must be either admin, teacher or student"});
    if(!req.file)
        return res.status(400).json({message:"Profile file is required"});

    const oldUser=await User.findOne({where:{id:userId}});
    if(!oldUser)
        return res.status(404).json({message:"User not found"});
    fs.unlinkSync(oldUser.photoes);

    if(req.decoded.role==='admin')
    {
        await User.update({name:name,password:password,email:email,role:role,photoes:req.file.path},{where:{id:userId}})
        .then(()=>{

            return res.status(200).json({message:"User updated successfully"});
        })
        .catch(err=>{
            return res.status(500).json({message:"Database error",error:err});
        });
    }
    else if(req.decoded.role==='student' && req.decoded.id===userId){  
        await User.update({name:name,password:password,email:email},{where:{id:userId}})
        .then(()=>{
            return res.status(200).json({message:"User updated successfully"});
        })
        .catch(err=>{
            return res.status(500).json({message:"Database error",error:err});
        });
    }
    else{
        return res.status(403).json({message:"ACCESS DENIED"});
    }
};

const deleteData=async(req,res)=>{
    const userId=parseInt(req.params.id);
    if(req.decoded.role==='admin')
    {
        await User.destroy({where:{id:userId,role:{[Op.ne]:'admin'}}})
        .then(()=>{
            return res.status(200).json({message:"User deleted successfully"});
        }).catch(err=>{
            return res.status(500).json({message:"Database error",error:err});
        });
    }
};

const getIdMarks = async (req, res) => {
  try {
    const userId = parseInt(req.params.id);

    const marksData = await Marks.findAll({
      where: { user_Id: userId },
      include: [
        {
          model: User,
          as:'user'
        },
        {
          model: Exams,
          as:'exam'
        },
        {
          model: Subjects,
          as:'subject'
        },
      ],
      order: [
        [{ model: Exams ,as:'exam'}, 'id', 'ASC'],
        [{ model: Subjects,as:'subject' }, 'id', 'ASC'],
      ],
    });
    if (!marksData || marksData.length === 0) {
    return res.status(404).json({ message: 'No marks found for this user.' });
    }
    const studentName = marksData[0].user.name;
    const groupedExams = marksData.reduce((acc, item) => {
    const examName = item.exam.name;

    if (!acc[examName]) {
        acc[examName] = {
        exam_name: examName,
        subjects: []
        };
    }

    acc[examName].subjects.push({
        subject_name: item.subject.name,
        marks: item.marks
    });

    return acc;
    }, {});
    const exams = Object.values(groupedExams);
    const result = {
        id:userId,
    student_name: studentName,
    exams
    };

    return res.status(200).json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};


const getOverAll = async (req, res) => {
  try {
    const examId = parseInt(req.params.id);

    if (isNaN(examId)) {
      return res.status(400).json({ error: 'Invalid exam ID' });
    }
    const topStudents = await Marks.findAll({
      where: { exam_Id: examId },
      attributes: [
        'user_Id',
        [fn('SUM', col('marks')), 'total_marks'], 
      ],
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['name'],
        },
        {
          model: Exams,
          as: 'exam',
          attributes: ['name'],
        },
      ],
      group: ['user_Id', 'user.id', 'exam.id'], 
      order: [[literal('total_marks'), 'DESC']],
      limit: 5, 
      raw: true,
    });

    console.log(topStudents)
    
    const result = topStudents.map(student => ({
      student_name: student['user.name'],
      total_marks: student.total_marks,
      exam_name: student['exam.name'],
    }));

    return res.status(200).json({
      examId,
      top5Students: result,
    });

  } catch (error) {
    console.error('Error fetching top 5 students:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

const getEachSubjectMark=async(req,res)=>{
    try {
    const examId = parseInt(req.params.id);

    if (isNaN(examId)) {
      return res.status(400).json({ error: 'Invalid exam ID' });
    }

    const results = await Marks.findAll({
      where: { exam_Id: examId },
      attributes: [
        'subject_Id',
        'user_Id',
        [fn('SUM', col('marks')), 'total_marks'],
      ],
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['name'],
        },
        {
          model: Subjects,
          as: 'subject',
          attributes: ['name'],
        },
        {
          model: Exams,
          as: 'exam',
          attributes: ['name'],
        },
      ],
      group: ['subject_Id', 'user_Id', 'user.id', 'subject.id', 'exam.id'],
      order: [
        [literal('subject_Id'), 'ASC'],
        [literal('total_marks'), 'DESC'],
      ],
      raw: true,
    });

    // 🔥 Step 2: Group results by subject and pick top 5 per subject
    const grouped = {};
    for (const row of results) {
      const subjectName = row['subject.name'];
      if (!grouped[subjectName]) grouped[subjectName] = [];

      if (grouped[subjectName].length < 5) {
        grouped[subjectName].push({
          student_name: row['user.name'],
          subject_name: subjectName,
          total_marks: row.total_marks,
          exam_name: row['exam.name'],
        });
      }
    }

    return res.status(200).json({
      examId,
      top5BySubject: grouped,
    });

  } catch (error) {
    console.error('Error fetching top 5 by subject:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports={login,addUsers,getAll,getId,putData,deleteData,getIdMarks,getOverAll,getEachSubjectMark};