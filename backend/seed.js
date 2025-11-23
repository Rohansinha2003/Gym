const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/gym-vending')
    .then(() => console.log('MongoDB Connected for Seeding'))
    .catch(err => console.log(err));

const products = [
    {
        name: 'Whey Protein Isolate',
        price: 2500,
        image: 'https://placehold.co/400x400/FF4500/white?text=Whey',
        category: 'Protein',
        stock: 10,
        description: 'High quality whey protein isolate, 25g protein per scoop.'
    },
    {
        name: 'Protein Bar (Choco)',
        price: 150,
        image: 'https://placehold.co/400x400/32CD32/white?text=Bar',
        category: 'Snack',
        stock: 50,
        description: 'Delicious chocolate peanut butter protein bar.'
    },
    {
        name: 'Creatine Monohydrate',
        price: 1200,
        image: 'https://placehold.co/400x400/1C1C1E/white?text=Creatine',
        category: 'Creatine',
        stock: 20,
        description: 'Pure micronized creatine monohydrate for strength.'
    },
    {
        name: 'Pre-Workout Shot',
        price: 100,
        image: 'https://placehold.co/400x400/FFD700/black?text=Pre',
        category: 'Pre-Workout',
        stock: 30,
        description: 'Instant energy shot with caffeine and beta-alanine.'
    },
    {
        name: 'Energy Drink',
        price: 120,
        image: 'https://placehold.co/400x400/00BFFF/white?text=Drink',
        category: 'Drink',
        stock: 40,
        description: 'Zero sugar energy drink.'
    }
];

const seedDB = async () => {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Database Seeded!');
    mongoose.connection.close();
};

seedDB();
