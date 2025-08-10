const express = require('express');
const uuid = require('uuid').v4();

const app = express();
const port = 4000;
const fs = require ("fs")

app.use(express.json());

const stores = [];

app.post('/stores', (req,res) => {
    const{ storeName, goods, unitPrice, quantity} = req.body;
    const totalPrice = parsefloat(unitPrice) * parseInt(quantity);
    const store = { storeName, goods, unitPrice, quantity,totalPrice, isAvailable };
    stores.push(store);
    res.json(store);
});

app.get('/stores', (req, res) => {
    res.json(stores);
})

app.get('/store/:index', (req,res) => {
    const index = req.params.index;
    if (index >= 0 && index < stores.length) {
        res.json(stores[index]);
    } else {
        res.status(404).json( { message: 'Store notb found' });
 }
});

app.put('/stores/:index',(req, res) => {
    const index = req.params.index;
    if(index >= 0 && index < stores.lenght) {
        const { storeName, goods, unitPrice, quantity } = req.body;
        const totalPrice = parseFloat(unitPrice) * parseInt(quantity);
        const isAvailable = quantity > 0;
        stores[index] = { storeName, goods, unitPrice, quantity, totalPrice, isAvailable };
        res.json(stores[index]);
 } else {
    res.status(404).json({ message: 'Store not found'});
  }
});

app.delete('/stores/:index', (req, res) => {
    const index = req.params.index;
    if (index >= 0 && index < stores.lenght) {
        stores.splice(index, 1);
        res.json( {message: 'Store deleted successfully'});
} else {
    res.status(404).json( { message: 'Store deleted successsfully'});
    }
});

app.listen(3000, () => {
    console.log('Server listening on Port: 4000');
});