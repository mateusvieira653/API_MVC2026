const express = require('expresse1');
const app = express();(' ./src/config/database');
const userRoutes = require(' ./src/routes/userRoutes');
const { sequelize } = require('./src/models');
//middleware
app.use(express.json());



//rotas
app.use('/api', userRoutes);

sequelize
.authenticate()
.then(() => {
    console.log('Conexão com o banco de dados estabelecida com sucesso.');
})
.catch((error) => {
    console.error('Erro ao conectar com o banco de dados:', error);
});
