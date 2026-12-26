//by John Henry Ayamepere
// for continual update (such that changes made are displayed immediately on the terminal, i installed nodemon), run 'npm run dev'

const express = require('express');//i imported express 
const app = express();//i then initialised the app
const port = 3000;// i then defined the port that i want to use



// i then proceeded with the first api that listens to my port and returns a value
app.listen(port, (req, res) => {
    console.log(`Server is running on port ${port}`);
});
//by John Henry Ayamepere