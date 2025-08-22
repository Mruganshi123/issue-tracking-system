const { Server } = require("socket.io")
const chatSocket = require("../features/chat/chat.socket");
const { verifyToken } = require("../utils/token");

function setUpSocket(server) {
    const io = new Server(server, {
        path: "/socket.io",
        cors: {
            origin: "*",
        },
    });

    io.use((socket, next) => {
        const token = socket.handshake.auth.token
        try {
            if (token) {
                const user = verifyToken(token);
                socket.user = user
                next()
            }
        } catch (err) {
            next(err);
        }

    });

    io.on("connection", (socket) => {
        console.log("User connected", socket.user.email);
        chatSocket(io, socket);
    });


}

module.exports = setUpSocket;