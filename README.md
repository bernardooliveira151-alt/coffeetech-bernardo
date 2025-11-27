# coffeetech-bernardo

Projeto CoffeeTech — pronto para subir ao GitHub.

**Repositório sugerido:** https://github.com/bernardo-oliveira151/coffeetech-bernardo

## Como usar (local)
1. Copie este projeto para sua máquina.
2. Crie um arquivo `.env` com as variáveis:
```
DB_HOST=localhost
DB_USER=seu_usuario_mysql
DB_PASSWORD=sua_senha
DB_NAME=seu_banco
```
3. Instale dependências:
```
npm install
```
4. Inicie o servidor:
```
node server.js
```
5. Abra no navegador: `http://localhost:3000`

## Como subir para o GitHub
No terminal da pasta do projeto:
```
git init
git add .
git commit -m "Primeiro commit do projeto CoffeeTech"
git branch -M main
git remote add origin https://github.com/bernardo-oliveira151/coffeetech-bernardo.git
git push -u origin main
```

> Observação: crie o repositório **exatamente** com o nome acima no GitHub (Settings → New repository) antes de executar o `git push`.

