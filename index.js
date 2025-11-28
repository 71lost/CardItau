const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const routes = require('./src/routes');
const path = require('path');

dotenv.config();

const app =  express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'src', 'front-end')));
app.use(routes);
const fs = require('fs');


 const connectDB =  async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Conectado ao MongoDB com sucesso!');
    } catch (error) {
        console.error('Erro ao conectar ao MongoDB:',  error);
    }
};

connectDB();


// adicionar temporariamente
app.get('/_list-img', (req, res) => {
  fs.readdir(path.join(__dirname, 'src', 'front-end', 'img'), (err, files) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ files });
  });
});

app.listen(process.env.PORT, ()=> {
    console.log('servidor rodando na porta', process.env.PORT);
});