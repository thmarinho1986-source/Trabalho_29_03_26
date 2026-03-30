🚀 API Fullstack - Gerenciamento de Usuários e Carros

🔗 Repositório:
👉 https://github.com/thmarinho1986-source/Trabalho_29_03_26.git

📖 Sobre o Projeto

Esta é uma API backend desenvolvida com Node.js e Express.js para gerenciamento de:

👥 Usuários
🚗 Carros

O projeto utiliza dois bancos de dados para demonstrar integração com diferentes tipos de persistência:

🟢 MongoDB → Dados não relacionais (Usuários)
🔵 MySQL → Dados relacionais (Carros)

A arquitetura segue o padrão MVC, com separação clara de responsabilidades:

Controllers (lógica de negócio)
Repositories (acesso a dados)
Middlewares (validação e logging)
🌐 Endpoints e Serviços
Serviço	URL / Porta
API	http://localhost:3000
MongoDB	mongodb://localhost:27019
MySQL	localhost:3307
🧰 Tecnologias Utilizadas
Node.js (v18+)
Express.js
MongoDB + Mongoose
MySQL + ORM (Sequelize ou similar)
Docker & Docker Compose
⚙️ Pré-requisitos

Antes de começar, você precisa ter instalado:

Node.js 18+
Docker e Docker Compose
Git
VS Code (recomendado)
Extensão: Thunder Client
🚀 Como Executar o Projeto
1. Clonar o repositório
git clone https://github.com/thmarinho1986-source/Trabalho_29_03_26.git
cd Trabalho_29_03_26
2. Instalar as dependências
npm install
3. Subir os bancos de dados com Docker
docker-compose up -d

📌 Containers esperados:

MongoDB → fullstack
MySQL → mysql_fullstack

Verifique se estão rodando:

docker ps
4. Executar a aplicação
# Produção
npm start

# Desenvolvimento (com hot reload)
npm run dev

✅ Logs esperados:

Servidor rodando na porta: 3000
MongoDB Conectado
🔗 Conexões com Banco
MongoDB
mongodb://localhost:27019/fullstack
MySQL
Host: localhost
Porta: 3307
Database: loja_de_carros
User: root
Password: root
🧪 Testando a API

Base URL:

http://localhost:3000/api
👥 Usuários (/users)
Método	Endpoint	Descrição
GET	/users	Listar todos
GET	/users/	Buscar por ID
POST	/users	Criar usuário
PUT	/users/	Atualizar
DELETE	/users/	Remover

📌 Exemplo:

{
  "name": "João Silva",
  "email": "joao@email.com",
  "age": 30
}
🚗 Carros (/cars)
Método	Endpoint	Descrição
GET	/cars	Listar todos
GET	/cars/	Buscar por ID
POST	/cars	Criar carro
PUT	/cars/	Atualizar
DELETE	/cars/	Remover

📌 Exemplo:

{
  "model": "Civic",
  "brand": "Honda",
  "year": 2023,
  "price": 120000,
  "color": "Prata"
}
🧪 Fluxo de Teste (Thunder Client)
Criar coleção: Fullstack API Tests
POST /users
GET /users
POST /cars
GET /cars
DELETE /cars/

💡 Use variáveis do Thunder Client para armazenar IDs.

📁 Estrutura do Projeto
src/
├── app.js
├── config/         # Configuração dos bancos
├── controllers/    # Regras de negócio
├── middlewares/    # Validações e logger
├── models/         # Schemas/ORM
├── repositories/   # Acesso ao banco
├── routes/         # Definição das rotas
└── server.js       # Inicialização do servidor

docker-compose.yml
🛠️ Scripts Disponíveis
npm start    # Produção
npm run dev  # Desenvolvimento
npm install  # Instalar dependências
🧩 Troubleshooting

🔴 Porta em uso

Altere a variável PORT no server.js

🔴 Erro ao conectar no banco

docker ps
docker-compose down
docker-compose up -d

🔴 Erro de validação

Verifique:
middlewares/validateUser.js
middlewares/validateCar.js

🔴 Logs

Middleware de logger registra todas as requisições
✅ Status do Projeto

✔️ API funcional
✔️ CRUD completo
✔️ Integração com MongoDB e MySQL
✔️ Arquitetura MVC