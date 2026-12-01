const path = require('path')
const jsonServer = require('json-server')
const auth = require('json-server-auth')

const app = jsonServer.create()

const dbPath = path.join(__dirname, 'db.json')
const router = jsonServer.router(dbPath)

app.db = router.db

app.use(jsonServer.defaults())
app.use(jsonServer.bodyParser)

const rules = auth.rewriter({
  users: 600,
})

app.use(rules)
app.use(auth)
app.use(router)

app.listen(3001, '127.0.0.1', () => {
  console.log('MiniMarket API is running on port 3001')
})
