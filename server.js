
import express from 'express'
import path from 'node:path'

const app = express()

const PORT = process.env.PORT || 3000

// Rota de monitoramento
app.get('/health', (req, res) => {
  res.status(200).send('ok')
})

// Caminho dos arquivos publicados pelo Vite
const distPath = path.resolve('dist')

// Disponibiliza os arquivos da landing page
app.use(express.static(distPath))

// Inicia o servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`BATERSHOP online na porta ${PORT}`)
})
