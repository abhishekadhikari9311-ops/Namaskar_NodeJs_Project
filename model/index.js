

const sequelize=require("../config/dbConfig")

const dbConnection=async () => {
    try {
   let db= await sequelize.authenticate()
 console.log('Connection has been established successfully.');
 sequelize.close()
 return db
} catch (error) {
    console.error('Unable to connect to the database:', error);
}
}


module.exports=dbConnection
