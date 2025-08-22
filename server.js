const app = require("./app");
const connectDB = require("./src/config/db");
const dotenv = require("dotenv");
const http = require('http');
const server = http.createServer(app);
const setUpSocket = require('./src/config/socket');

dotenv.config();
setUpSocket(server);
connectDB()
    .then(() => {
        server.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });
    })
    .catch((err) => {
        console.error("Failed to connect to database:", err);
        process.exit(1);
    });