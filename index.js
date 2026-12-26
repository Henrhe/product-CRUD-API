//by John Henry Ayamepere
//for continual update (such that changes made are displayed immediately on the terminal) 
const express = require('express');//1. i imported express 
const port = 3000;//3. i then defined the port that i want to use 
const productRoutes = require('./routes/productsRoutes'); 
const app = express();//2. i then initialised the app 
app.use(express.json);//5. i then configured the middleware to allow me return json 
//4. i then connected my product routes 
app.use('/api/products', productRoutes); 
app.get('/', (req, res) => { 
res.json({ message: "Product CRUD API is running" }); 
}); 
//6. i then made the app listen to my port 
app.listen(port, () => { 
console.log(`Server is running on port ${port}`); 
}); 
//by John Henry Ayamepere