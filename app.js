// require express
const express = require('express');
//initialize a new instance of express
const app =express();
//assign a port
const PORT = 3000;


//route handler
app.get('/', (req, res) =>{
    req.setEncoding("Hello, World!");
});


// CREATE OUR SERVER
app.listen(PORT, ()=>{
    console.log(`Connected on port ${PORT}`);
});