//by John Henry Ayamepere
// for continual update (such that changes made are displayed immediately on the terminal, i installed nodemon), run 'npm run dev'

const express = require('express');//1. i imported express so that i can use it after installing it
const port = 3000;//3. i then defined the port that i want to use

const app = express();//2. i then initialised the app
app.use(express.json);//5. i then configured the middleware to allow me return json in my browser

//4. i then proceeded to adding the api that listens to my port and returns a value
app.listen(port, (req, res) => {
   try {
    app.get('/', (req, res) => {//6.inside the try (of the try catch block), i then added my all my api functions
        res.send();
    });




    app.post('/', (req, res) => {//6.inside the try (of the try catch block), i then added my all my api functions
        res.send();
    });




     app.patch('/', (req, res) => {//6.inside the try (of the try catch block), i then added my all my api functions
        res.send();
    });



    app.delete('/', (req, res) => {//6.inside the try (of the try catch block), i then added my all my api functions
        res.send();
    });


    
    console.log(`Server is running on port ${port}`);
   } catch (error) {
      console.log(error.message);
   }
});

//by John Henry Ayamepere