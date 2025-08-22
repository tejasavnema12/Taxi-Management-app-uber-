const http = require('http');
const app = require('./app');

const authRoutes = require("./routes/authRoutes");
const port =process.env.PORT||3000;
console.log(process.env.PORT)




const server = http.createServer(app);
app.use("/api/auth", authRoutes);
server.listen(port,()=>{
 console.log(`Server is running on port ${port}`)
 //console.log(server)
}
)