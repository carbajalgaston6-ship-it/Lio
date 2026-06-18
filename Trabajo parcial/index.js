const express = require ('express')
const servidor = express()

servidor.get('/arrayDeLibros', (req, res) => {
    res.json(arrayDeLibros)
})

servidor.post('/arrayDeLibros', (req, res) => {
    const nuevoLibro = req.body
    arrayDeLibros.push(nuevoLibro)
    res.status(201).json(nuevoLibro)
})

const arrayDeLibros = [
    { id: 123678, titulo: "Harry Potter", autor: "J.K. Rowling" },
    { id: 245678, titulo: "Don Quijote", autor: "Miguel de Cervantes" },
    {id:  234368, titulo: "El señor de los anillos", autor : "J.R.R. Tolkien"},
    {id: 234568, titulo: "El Principito", autor: "Antoine de Saint-Exupery"},
    {id: 234569, titulo: "El Alquimista", autor: "Paulo Cohello"},
    {id: 234456, titulo: "El Codigo Da Vinci", autor: "Dan Brown"},
    {id: 235789, titulo: "El Hobbit", autor: "J.R.R. Tolkien"},
    {id: 234587, titulo: "El Monje Que Vendio Su Ferrari", autor: "Joel Osteen"},
    {id: 237678, titulo: "El Diario de Ana Frank", autor: "Anne Frank"},
    {id: 235678, titulo: "El Retrato de Dorian Gray", autor: "Oscar Wilde"}
]

servidor.listen(8053)


servidor.get('/', (req, res) => {
        res.send("Servidor ok")
})

