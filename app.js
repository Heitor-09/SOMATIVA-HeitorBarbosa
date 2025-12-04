import express from "express"

const app = express()

app.use(express.json())

const filme = [
    {
        id: 1,
        nome: "Carros",
        produtora: "Disney",
        genero: "Acao",
        ano_lancamento: 2000
    }
]

function buscarFilme(id) {
    return filme.findIndex(Filme => {
        return Filme.id === Number(id)
    })
    //
}

app.get("/", (req, res) => {
    res.status(200).send("encontrando filmes")
})

app.get("/filme", (req, res) => {
    res.status(200).json(Filme)
})

app.get("/filme/:id", (req, res) => {
    const index = buscarFilme(req.params.id)
    res.status(200).json(Filme[index])
})

app.post("/filme", (req, res) => {
    livros.push(req.body)
    res.status(201).json(Filme[index])
})//

app.put("/filme/:id", (req, res) => {
    const index = buscarFilme(req.params.id)

    Filme[index].titulo_filme = req.body.titulo_filme

    res.status(200).json(Filme[index])
})

app.delete("/filme/:id", (req, res) => {
    const index = buscarFilme(req.params.id)
    Filme.splice(index, 1)
    res.status(200).json(Filme[index])
})

export default app