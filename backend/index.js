
import connectDB from "./config/db.js"
import app from "./app.js"
import dotenv from "dotenv"

dotenv.config()
connectDB().then(() => {
    app.listen(8000, () => console.log("Server is running")
    )
}).catch((err) => console.log(`error occured ${err}`)
)
