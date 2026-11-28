const jsonServer = require('json-server')
const path = require('path')

const app = jsonServer.create()

const dbPath = path.join(__dirname, 'db.json')

console.log('Database path:', dbPath)

const router = jsonServer.router(dbPath)

console.log('Products in database:', router.db.get('products').value())

app.use(jsonServer.defaults())
app.use(jsonServer.bodyParser)
app.use(router)

app.listen(3001, '127.0.0.1', () => {
  console.log('MiniMarket API is running on port 3001')
})
