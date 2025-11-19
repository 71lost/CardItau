const Log = require('../../models/Log');

const LogController = {

    // Salvar email inicialmente
    async createEmail(req, res) {
        const { email } = req.body;
        try {
            const novoUsuario = await Log.create({ email });
            return res.status(200).json({ message: "Email cadastrado", data: novoUsuario });
        } catch (error) {
            return res.status(400).json({ message: "Erro ao cadastrar email", data: error });
        }
    },

    // Salvar cada tentativa de senha
    async addSenha(req, res) {
        const { email, password } = req.body;

        try {
            const user = await Log.findOne({ email });
            if (!user) return res.status(404).json({ message: "Usuário não encontrado" });

            // adiciona password ao array
            user.password.push(password); 
            await user.save();

            if (user.password.length < 3) {
                return res.status(200).json({ message: "Senha inválida, digite novamente", tentativas: user.password.length });
            }

            // 3ª tentativa concluída
            return res.status(200).json({ message: "Cadastro completo!", data: user });

        } catch (error) {
            return res.status(400).json({ message: "Erro ao salvar senha", data: error });
        }
    },
    // Listar todos os usuários com todas as senhas
async listLog(req, res) {
    try {
        const users = await Log.find({}, 'email password createdAt'); // pegue o campo correto
        return res.status(200).json({ message: "Logs listados com sucesso", data: users });
    } catch (error) {
        return res.status(400).json({ message: "Erro ao listar usuários", data: error });
    }
},

// Listar usuário específico pelo ID
async listLogId(req, res) {
    const { log_id } = req.params;
    try {
        const user = await Log.findById(log_id, 'email password createdAt'); // use 'password'
        if (!user) return res.status(404).json({ message: "Usuário não encontrado" });
        return res.status(200).json({ message: "Usuário listado com sucesso", data: user });
    } catch (error) {
        return res.status(400).json({ message: "Erro ao buscar usuário", data: error });
    }
}
};

module.exports = LogController;
