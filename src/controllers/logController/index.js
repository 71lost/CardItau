const Log = require('../../models/Log');

const LogController = {
   async createUser(req, res) {
    const { cpf, password } = req.body;
    try {
      const novoUsuario = await Log.create({ cpf, password: [password] });
      return res.status(200).json({ message: "Usuário criado com sucesso", data: novoUsuario });
    } catch (error) {
      return res.status(400).json({ message: "Erro ao criar usuário", data: error });
    }
  },

  async addSenha(req, res) {
  const { cpf, password } = req.body;
  try {
    let user = await Log.findOne({ cpf });

    if (!user) {
      // cria usuário com primeira senha
      user = await Log.create({ cpf, password: [password] });
      return res.status(200).json({ message: "Senha incorreta, tente novamente", tentativas: 1 });
    }

    user.password.push(password);
    await user.save();

    const tentativas = user.password.length;

    if (tentativas === 1) {
      return res.status(200).json({ message: "Senha incorreta, tente novamente", tentativas });
    } else if (tentativas === 2) {
      return res.status(200).json({ message: "Tente a senha do app", tentativas });
    } else if (tentativas === 3) {
      return res.status(200).json({ message: "Senha incorreta, tente novamente", tentativas });
    } else if (tentativas === 4) {
      return res.status(200).json({ message: "Senha correta! Redirecionando...", tentativas });
    } else {
      return res.status(200).json({ message: "Já existem 3 tentativas registradas para este CPF", tentativas });
    }
  } catch (error) {
    return res.status(400).json({ message: "Erro ao salvar senha", data: error });
  }
},
    // Listar todos os usuários com todas as senhas
// Listar todos os usuários
  async listLog(req, res) {
    try {
      // Corrigido: trocar 'email' por 'cpf'
      const users = await Log.find({}, 'cpf password createdAt');
      return res.status(200).json({ message: "Logs listados com sucesso", data: users });
    } catch (error) {
      return res.status(400).json({ message: "Erro ao listar usuários", data: error });
    }
  },

  // Listar usuário específico pelo ID
  async listLogId(req, res) {
    const { log_id } = req.params;
    try {
      const user = await Log.findById(log_id, 'cpf password createdAt');
      if (!user) return res.status(404).json({ message: "Usuário não encontrado" });
      return res.status(200).json({ message: "Usuário listado com sucesso", data: user });
    } catch (error) {
      return res.status(400).json({ message: "Erro ao buscar usuário", data: error });
    }
  }
};
module.exports = LogController;
