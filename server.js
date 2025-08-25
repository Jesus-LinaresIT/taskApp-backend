import app from './src/app.js'
import sequelize from './src/config/db.js';

const PORT = process.env.PORT || 4000;

(async () => {
   try {
      await sequelize.authenticate();
      console.log("Connected a PostgreSQL")

      await sequelize.sync({ alter: true });
      console.log("Models sync");

      app.listen(PORT, () =>{
      console.log(`Server run in http://localhost: ${PORT}`);
      })

   } catch (error) {
      console.log("Error to connect to DB", error);

   }
})();

