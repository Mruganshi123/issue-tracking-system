const Chat = require("./chat.model");

module.exports = (io, socket) => {
    socket.on("joinRoom", ({ issueId }) => {
        socket.join(issueId);
        console.log(`Socket ${socket.id} joined room ${issueId}`);
    });


    socket.on('sendMessage', async ({ issueId, message, recieverId }) => {

        const newMsg = await Chat.create({
            issue: issueId,
            message,
            sender: socket.user.id,
            reciever: recieverId,
        });
        console.log(newMsg);

        //Broadcast to all the users in the room
        io.to().emit('receiveMessage', {
            _id: newMsg._id,
            message: newMsg,
            sender: socket.user.id,
            senderRole: socket.user.role,
            reciever: recieverId,
            timestamp: newMsg.timestamp,
        });
    });
    socket.on("disconnect", () => {
        console.log("User disconnected");
    });

}