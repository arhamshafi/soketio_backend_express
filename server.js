import express from "express"
import cors from "cors"
import http from "http"
import { Server } from "socket.io"

const app = express()
const server = http.createServer(app)

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
})

io.on("connection", (socket) => {
    console.log("🟢 User Connected", socket.id);

    socket.on("front_sms", (sms) => {
        console.log("From Front end :", sms);
        socket.emit("server-message", "Server Recive sms")

    })

    socket.on("disconnect", () => {
        console.log("🔴 User disconnected:", socket.id);
    })

})


app.use(cors())
app.use(express.json())

server.listen(5765, () => {
    console.log("server is runnig on port : 5765");
})