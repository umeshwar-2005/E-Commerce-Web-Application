const db = require('./db');

const products = [
  {
    name: 'Laptop',
    price: 50000,
    image: 'https://via.placeholder.com/200',
    description: 'Gaming Laptop'
  },
  {
    name: 'Mobile',
    price: 20000,
    image: 'https://via.placeholder.com/200',
    description: 'Android Mobile'
  },
  {
    name: 'Headphones',
    price: 3000,
    image: 'https://via.placeholder.com/200',
    description: 'Wireless Headphones'
  }
];

products.forEach((product) => {
  db.run(
    `INSERT INTO products(name, price, image, description)
     VALUES(?,?,?,?)`,
    [product.name, product.price, product.image, product.description]
  );
});

console.log('Products Inserted');