const { io } = require("socket.io-client");
const readline = require("readline");

const ISSUE_ID = "688c7e7363f6411bafc5c62e";
//manager
// const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4OGM1OWY2M2Y1ZDliMjI3M2FkYjAwMSIsInJvbGUiOiJtYW5hZ2VyIiwiY29tcGFueSI6IjY4OGM0Y2E5MDlkN2Y4ODZkODk0MTY3YyIsImVtYWlsIjoiYWtraUB3ZWJjcmVhdGEuY29tIiwiaWF0IjoxNzU0MDI4NTc3LCJleHAiOjE3NTQyODc3Nzd9.z3z6bv3VxLHWjstRsbNfWjIrSvA2aTq6U1xbd2CjtII';
// const RECEIVER_ID = "688c588de2ceb5ca7ab5477c";

//hr
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4OGM1ODhkZTJjZWI1Y2E3YWI1NDc3YyIsInJvbGUiOiJociIsImNvbXBhbnkiOiI2ODhjNGNhOTA5ZDdmODg2ZDg5NDE2N2MiLCJlbWFpbCI6ImtleXVyaUB3ZWJjcmVhdGEuY29tIiwiaWF0IjoxNzU0MDM4OTYyLCJleHAiOjE3NTQyOTgxNjJ9.B-DH-geJzKvrBBVZVmPTrBFlQoFNSBKAlhuPtoorgII';
const RECEIVER_ID = "688c588de2ceb5ca7ab5477c";

const socket = io("http://localhost:5000", {
    auth: { token: TOKEN },
    reconnection: false,
});

socket.on("connect", () => {
    console.log("✅ Connected as:", socket.id);

    console.log("Joining room:", ISSUE_ID);

    socket.emit("joinRoom", { issueId: ISSUE_ID });

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    rl.on("line", (input) => {
        socket.emit("sendMessage", {
            issueId: ISSUE_ID,
            message: input,
            recieverId: RECEIVER_ID,
        });
    });

});

socket.on("receiveMessage", (data) => {
    const tag = data.sender === socket.user?.id ? "🟢 You" : `💬 ${data.senderRole}`;
    console.log(`${tag}: ${data.message.message}`);
});
