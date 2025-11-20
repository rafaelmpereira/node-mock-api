const { default: mongoose } = require("mongoose");

const connectToDataBase = async () => {
  await mongoose
    .connect(
      `mongodb+srv://${process.env.MONGO_USR}:${process.env.MONGO_PASS}@mongodb.wh70wme.mongodb.net/?appName=MongoDB`
    )
    .then(console.log("Sucesso na conexão ao banco"))
    .catch((error) => {
      console.log("Ocorreu um erro: ", error);
    });
};

module.exports = connectToDataBase;
