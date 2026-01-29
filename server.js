import express from "express"
import cors from "cors"

const app = express()

app.use(cors())
app.use(express.json())

app.listen(5765, () => {
    console.log("server is runnig on port : 5765");
})