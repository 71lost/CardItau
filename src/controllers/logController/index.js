const Log = require('../../models/Log');
const mongoose = require('mongoose');

const LogController = {

    async createLog(req, res) {
        const {email, password}= req.body;

        try {
           const novoLogin = await Log.create({email, password});
           return res.status(200).json( {message:"Cadastrado com sucesso", data:novoLogin});
        } catch (error) {
            console.log(error, "error para cadastrar");
            return res.status(400).json({message:"erro ao logar ", data:error});
        }
    },

    async listLogId(req, res){
        const { id } = req.params;
        try {
            const user = Log.findById(id);
            if(!user){
                throw new Error("usuario nao existe no banco de dados");
            } 
            return res.status(200).json({message:"usuario listado com sucesso", data:user});
        } catch (error) {
            return res.status(400).json({message:"erro nao conseguimos user o usuario", data:error});
        }
    }, 

    async listLog(req, res){
        try {
            const users = await Log.find();
            return res.status(200).json({message:"Log listado com sucesso", data:users});
        } catch (error) {
            return res.status(400).json({message:"Erro ao listar usuario", data:error});
        }
    }

}

module.exports = LogController;