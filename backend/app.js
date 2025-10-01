// import express from "express";
// import cors from "cors";
// import taskRouters from "./routes/tasks.routes.js"
// const app = express();

// app.use(express.json());
// app.use(cors({
//     origin: "*",
//     credential: true
// }))


// app.use("/api/tasks", taskRouters);

// export default app;


import express from "express";
import cors from "cors";
import taskRouters from "./routes/tasks.routes.js"
const app = express();
app.use(express.json());
app.use(cors({
    origin: "*",
    credential: true
}))
// app.use(cookieparser)

app.use("/api/tasks", taskRouters)

export default app;