
require('dotenv').config()

const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req , res) => {
    res.end('Dhruv is a good boy')
})

app.get('/login',(req,res) => {
    res.send('<h1>Please login page Dhruv is good boy</h1>')
})

app.get('/youtube', (req,res) => {
    res.send('<h1>Youtube is a good platform</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})

