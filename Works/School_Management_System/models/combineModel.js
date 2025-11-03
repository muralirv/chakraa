const { sequelize } = require('../db/db.js');
const { User } = require('./userModels.js');
const { Subjects } = require('./subjectsModel.js');
const { Exams} = require('./examsModel.js');
const { Marks } = require('./marksModel.js');

// User -> Mark
User.hasMany(Marks, { foreignKey: 'user_Id',as:'user' });
Marks.belongsTo(User, { foreignKey: 'user_Id' ,as:'user' });

// Subject -> Mark
Subjects.hasMany(Marks, { foreignKey: 'subject_Id' ,as:'subject'});
Marks.belongsTo(Subjects, { foreignKey: 'subject_Id' ,as:'subject'});

// Exam -> Mark
Exams.hasMany(Marks, { foreignKey: 'exam_Id',as:'exam'});
Marks.belongsTo(Exams, { foreignKey: 'exam_Id' ,as:'exam'});

// Export everything
module.exports = { sequelize, User, Subjects, Exams, Marks };
