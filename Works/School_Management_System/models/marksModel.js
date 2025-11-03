const { Sequelize, DataTypes, Model } = require('sequelize');
const { sequelize } = require('../db/db.js');
const { User } = require('./userModels.js');
const { Subjects } = require('./subjectsModel.js');
const { Exams } = require('./examsModel.js');

class Marks extends Model {}

Marks.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    user_Id: {
      type: DataTypes.INTEGER,
      allowNull: false,      // userId must exist
    },

    subject_Id: {
      type: DataTypes.INTEGER,
      allowNull: false,      // subjectId must exist
    },

    exam_Id: {
      type: DataTypes.INTEGER,
      allowNull: false,      // examId must exist
    },

    marks: {
      type: DataTypes.INTEGER,
      allowNull: true,       // marks can be null if not entered yet
      validate: {
        min: 0,
        max: 100,            // optional: marks between 0 and 100
      },
    },
  },
  {
    sequelize,               // connection instance
    modelName: 'Marks',       // model name in Sequelize
    tableName: 'marks',      // table name in MySQL
    timestamps: false,       // disable createdAt, updatedAt
  }
);
sequelize.sync({alter:false});

module.exports = { Marks };
