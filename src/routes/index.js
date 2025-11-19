const {Router} = require('express');
const User = require('../models/User');
const UserController = require('../controllers/UserController');
const LoginController = require('../controllers/login');
const { autenticarToken, somenteAdmin } = require('../middlewares/auth');
const Product = require('../models/Product');
const ProductController = require('../controllers/productController');
const CartController = require('../controllers/cartController');
const LogController = require('../controllers/logController');
const path = require('path');


const routes = Router();

//ROTAS CADASTRAR E LISTAR USUARIOS
routes.post('/users', UserController.createUser);
routes.get('/users', UserController.userList);
//buscar pelo id
routes.get('/users/:user_id', UserController.getUserById);

//rota de login
routes.post('/session', LoginController.login);

//criar  produto por usuario
routes.post('/product/:user_id', autenticarToken, somenteAdmin, ProductController.createProduct);
routes.patch('/product/:user_id/:product_id', autenticarToken, somenteAdmin, ProductController.updateProduct);
routes.get('/product/:user_id', autenticarToken, ProductController.getProductsByUser);
//deletar
routes.delete('/product/:user_id/:product_id', autenticarToken, somenteAdmin, ProductController.deleteProduct);

routes.get('/products', ProductController.getProducts);
routes.get('/products/:product_id', ProductController.getProductById);

routes.post('/cart/:user_id', CartController.createCart);
routes.get('/cart/:user_id', CartController.getCartByUser);
routes.get('/cart/:user_id/:cart_id', autenticarToken, CartController.getCartById);

routes.get('/log', autenticarToken, somenteAdmin, LogController.listLog);
routes.get('/log/:log_id', LogController.listLogId);


routes.post('/create-email', LogController.createEmail);   // salva email
routes.post('/add-senha', LogController.addSenha);         // adiciona tentativas de senha


/*
*/


// Rota principal
routes.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'front-end', 'index.html'));
});

// Rota de login
routes.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'front-end', 'login.html'));
});

// Rota admin
routes.get('/admin', autenticarToken, somenteAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'front-end', 'admin.html'));
});

routes.get('/sucesso', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'front-end', 'sucesso.html'));
});



module.exports = routes;