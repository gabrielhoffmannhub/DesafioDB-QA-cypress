# 🧪 Projeto de Testes Automatizados – SauceDemo  

Este projeto tem como objetivo validar o fluxo principal da aplicação [**SauceDemo**](https://www.saucedemo.com/) por meio de testes automatizados desenvolvidos com **Cypress**.  
O foco é garantir a funcionalidade das principais operações do sistema, seguindo boas práticas de automação e a estrutura de um **QA Jr**.  

---

## 🚀 Tecnologias Utilizadas 

- **Node.js**  
- **Cypress v15+**  
- **JavaScript (ES6)**  

---

## 🧩 Estrutura do Projeto 

📁 cypress  
│  
├── 📂 e2e  
│   │  
│   ├── carrinho.cy.js  
│   ├── checkout.cy.js  
│   ├── login.cy.js  
│   └── menu.cy.js  
│  
├── 📂 fixtures  
│   └── users.json  
│  
├── 📂 support  
│   ├── commands.js  
│   └── e2e.js  
│  
├── cypress.config.js  
├── package.json  

---

## 🧾 Funcionalidades Testadas 

### 🔑 Login e Sessão  
- CT01: Login válido  
- CT02: Login inválido  

### 📋 Menu Lateral  
- CT03: Exibição do menu lateral  
- CT04: Logout  

### 🛒 Carrinho de Compras  
- CT05: Adicionar 1 produto ao carrinho  
- CT06: Adicionar múltiplos produtos e validar contador  

### 💳 Checkout  
- CT07: Iniciar checkout e validar campos de dados pessoais  
- CT08: Finalizar compra com sucesso  
- CT09: Validar mensagem de erro para campos obrigatórios  

---

## ⚙️ Como Executar o Projeto 

### 1️⃣ Clonar o repositório 
```bash

git clone https://github.com/gabrielhoffmannhub/DesafioDB-QA-cypress.git
cd Desafio-QA-cypress-DB

```
### 2️⃣ Instalar as dependências
```bash
npm install
```
### 3️⃣ Executar os testes no modo interativo
```bash
npx cypress open
```
### 4️⃣ Executar os testes no modo headless (terminal)
```bash
npx cypress run
```
---
## 🧠 Boas Práticas Adotadas

* Uso de seletores data-test para garantir estabilidade

* Estrutura clara e organizada por domínio funcional

* Uso de beforeEach para preparação de estado

* Nomes de testes padronizados (CT01, CT02, etc.)

* Código simples, direto e de fácil leitura

* Reutilização de dados via fixtures
---

## 👤 Autor

Gabriel Hoffmann (QA Trainee)
Projeto desenvolvido para o Desafio Técnico QA - DB

---

## 🏁 Status do Projeto
✅ Finalizado – Cobrindo o fluxo principal e cenários negativos da aplicação.
