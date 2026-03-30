# 🚀 API Fullstack - Gerenciamento de Usuários e Carros

🔗 Repositório:  
[https://github.com/thmarinho1986-source/Trabalho_29_03_26](https://github.com/thmarinho1986-source/Trabalho_29_03_26)

---

## 📖 Sobre o Projeto

API backend desenvolvida com **Node.js** e **Express.js** para gerenciamento de:

- 👥 Usuários  
- 🚗 Carros  

O projeto utiliza dois bancos de dados para demonstrar integração com diferentes tipos de persistência:

- 🟢 **MongoDB** → Dados não relacionais (Usuários)  
- 🔵 **MySQL** → Dados relacionais (Carros)

A arquitetura segue o padrão **MVC**, com separação clara de responsabilidades:

- **Controllers** → Lógica de negócio  
- **Repositories** → Acesso aos dados  
- **Middlewares** → Validação e logging  

---

## 🌐 Endpoints e Serviços

| Serviço | URL / Porta |
|---------|------------|
| API     | http://localhost:3000 |
| MongoDB | mongodb://localhost:27019 |
| MySQL   | localhost:3307 |

---

## 🧰 Tecnologias Utilizadas

- Node.js (v18+)  
- Express.js  
- MongoDB + Mongoose  
- MySQL + ORM (Sequelize ou similar)  
- Docker & Docker Compose  
- VS Code + Thunder Client  

---

## ⚙️ Pré-requisitos

Antes de começar, instale:

- Node.js 18+  
- Docker e Docker Compose  
- Git  
- VS Code (recomendado)  
- Extensão: Thunder Client  

---

## 🚀 Como Executar o Projeto

1. **Clonar o repositório**

```bash
git clone https://github.com/thmarinho1986-source/Trabalho_29_03_26.git
cd Trabalho_29_03_26