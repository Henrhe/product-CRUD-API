//by John Henry Ayamepere
//for continual update (such that changes made are displayed immediately and updated on the terminal), 
// i installed and used nodemon to run my server.
const express = require('express');//1. i imported express, which i had installed
const port = 3000;//3. i then defined the port that i want to use 
const productRoutes = require('./routes/productsRoutes'); // i the productRoutes file, which i had created in the routes folder  



const app = express();//2. i then initialised the app


app.use(express.json());//5. i then configured the middleware to allow me return json 
app.use('/api/products', productRoutes);//4. i then connected my product routes


app.get('/', (req, res) => { 
res.json({ message: "Product CRUD API is running" }); 
}); 

app.listen(port, () => { //6. i then made the app listen to my port 
console.log(`Server is running on port ${port}`); 
});
//by John Henry Ayamepere