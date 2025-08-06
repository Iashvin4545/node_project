// INDRAJEETSINH 
const express = require('express');
const router = require("./routes/pages");


const app =express();
//assign a port
const PORT = 3000;

//implementing routes
app.use(router);



// CREATE OUR SERVER
app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});