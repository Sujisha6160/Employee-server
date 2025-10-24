// 1. import json server
const JSONServer = require('json-server')

// 2. Create server for running json file
const EmployeeServer = JSONServer.create()

// 3. Create middleware
const middleware = JSONServer.defaults()

// 6. import db.json file
const router = JSONServer.router("db.json")

// 4. define port to run the server
const PORT = 3000 || process.env.PORT

// 5. use middleware
EmployeeServer.use(middleware)

// 7.use router
EmployeeServer.use(router)

// 8.tell server to listen for client request
EmployeeServer.listen(PORT, () => {
    console.log(`Employee Directory started at PORT number ${PORT}`);

})