const express = require("express");
const app = express();

const PORT = 3000;

// Middleware: Isso ensina o Express a entender dados enviados no formato JSON
app.use(express.json());

//Rota 1 : GET retorna dados
app.get("/jogos", (req, res) => {
    res.status(200).json({ mensagem: "Aqui esta a lista de jogos"})
});

//Rota 2 : POST recebe os dados para criar algo
app.post("/jogos", (req,res) =>{
    const novojogo = req.body; // Pega o JSON que o cliente enviou
    res.status(201).json({
        mensagem: "Jogo cadastrado com sucesso!",
        dados: novojogo
    })
});

//Rota 3 : PUT Atualiza um registro completo (usamos o /:id para saber qual atualizar)
app.put("/jogos/:id", (req, res) => {
    const idJogo = req.params.id; // Pega o ID da URL
    res.status(200).json({ mensagem: `O jogo de ID ${idJogo} foi totalmente atualizado.` })
});

//Rota 4 : PATCH Atualiza um pedaco do registro
app.patch("/jogos/:id/status", (req,res) => {
    const idJogo = req.params.id;
    res.status(200).json({ mensagem: `O status do jogo de ID ${idJogo} foi alterado`})
});

//Rota 5 : DELETE Apaga o registro
app.delete("/jogos/:id", (req,res) => {
    const idJogo = req.params.id;
    res.status(200).json({ mensagem: `O jogo de ID ${idJogo} foi deletado do sistema com sucesso`})
});

app.listen(PORT, () => {
    console.log(`Servidor rodando perfeitamente em http://localhost:${PORT}`);
});