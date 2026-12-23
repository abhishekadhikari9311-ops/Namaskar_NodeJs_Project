

const { DataTypes } = require("sequelize");
const sequelize=require("../config/dbConfig")

const dbConnection=async () => {
    try {
   let db= await sequelize.authenticate()
 console.log('Connection has been established successfully.');

 await sequelize.sync({alter:false}).then(()=>console.log("migration successful")
 ).catch(()=>console.log("migration unsuccessful")
 )

 console.log("all models synchronize successfully.........");
 

//  sequelize.close()
 return db
} catch (error) {
    console.error('Unable to connect to the database:', error);
}
}

const db={}

//  importing models

 db.user
= require("./userModel")(sequelize,DataTypes)

db.question= require("./questionModel")(sequelize,DataTypes)

db.answer=require("./answerModel")(sequelize,DataTypes)

// relationship

db.user.hasMany(db.question)
db.question.belongsTo(db.user)


module.exports={dbConnection,db}