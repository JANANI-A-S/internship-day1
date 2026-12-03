// import http from "http";

// const server = http.createServer((req, res) => {
//     if(req.method === "GET" && req.url === "/"){
//         res.end("Welcome to Home page");
//     }
//     else if(req.method === "GET" && req.url === "/about"){
//         res.end("Welcome to About page");
//     }
// else {
//     res.statusCode = 404;
//     res.end("Page Not Found");
// }
// });

// server.listen(3000, () => {
//     console.log("server runing on port 3000");
// });


// import helmet from "helmet";
// import express from "express"
// import cors from "cors"
// const app = express()
// app.use(helmet());
// const port = 5000

// app.use(cors({
//     origin:"http://localhost:3000"
// }))

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })
// app.get('/about', (req, res) => {
//   res.send('this is about page!')
// })
// app.get('/student', async (req, res) => {
//    res.json([
//     {id:1, name:"Arun"},
//     {id:2,name: "Rahul"}
//    ]);
// });

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })

// import express from "express";
// import cors from "cors";
// const app = express();

// import 'dotenv/config'
// const port = Process.evn.PORT;
// app.app.use(helmet());
// app.use(express.json());


import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import 'dotenv/config';

import studentRouter from './studentRouter.js';

const app = express();

const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(helmet());

// Home route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Student routes
app.use('/students', studentRouter);

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});