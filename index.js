import 'dotenv/config'
import express from 'express'

const app = express()
const PORT = process.env.PORT || 4010

app.use(express.json())

app.get('/', (req, res) => {
  res.send({ message: 'Hello from express server' })
})

app.listen(PORT, () => {
  console.log(`Server is runnig on port ${PORT}`);
})