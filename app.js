// app.js
import express from "express";

const app = express();
const PORT = 5000;

;

/** 
 *1. simple root route
*/
app.get("/", (req, res) => {
    res.send("welcome to express ES6 Setup");
});
/**
 * 2. Example GET route with plain response
 */
app.get("/mani" , (req, res) => {
    res.json( { message: "This is a GET route example" });
});

//start server
app.listen(PORT, () =>{
    console.log(`server running at http://localhost:${PORT}`);
} );