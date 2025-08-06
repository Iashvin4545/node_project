
const express = require('express');
//onst router = require("./routes/pages");


const app =express();
//assign a port
const PORT = 3000;

//implementing routes

router.get("/", (req, res) =>{
    res.send("Hello, World!");

});


// CREATE OUR SERVER
app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});