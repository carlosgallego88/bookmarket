const db = require('./database');
const bcrypt = require('bcryptjs');

const seedDatabase = () => {
  const deleteData = db.transaction(() => {
    db.prepare('DELETE FROM favorites').run();
    db.prepare('DELETE FROM reviews').run();
    db.prepare('DELETE FROM order_items').run();
    db.prepare('DELETE FROM orders').run();
    db.prepare('DELETE FROM products').run();
    db.prepare('DELETE FROM categories').run();
    db.prepare('DELETE FROM users').run();
  });

  deleteData();

  const sellerPassword = bcrypt.hashSync('seller123', 10);
  const buyerPassword = bcrypt.hashSync('buyer123', 10);

  const insertUser = db.prepare(`
    INSERT INTO users (name, email, password, role)
    VALUES (?, ?, ?, ?)
  `);

  const seller = insertUser.run(
    'John Seller',
    'seller@bookmarket.com',
    sellerPassword,
    'seller'
  );

  const buyer = insertUser.run(
    'Anna Buyer',
    'buyer@bookmarket.com',
    buyerPassword,
    'buyer'
  );

  const insertCategory = db.prepare(`
    INSERT INTO categories (name)
    VALUES (?)
  `);

  const fiction = insertCategory.run('Fiction');
  const technology = insertCategory.run('Technology');
  const history = insertCategory.run('History');
  const education = insertCategory.run('Education');

  const insertProduct = db.prepare(`
    INSERT INTO products
    (
      seller_id,
      category_id,
      name,
      description,
      price,
      stock,
      image
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const product1 = insertProduct.run(
    seller.lastInsertRowid,
    fiction.lastInsertRowid,
    '1984',
    'A second-hand copy of the classic novel by George Orwell.',
    9.99,
    5,
    'https://placehold.co/300x400?text=1984'
  );

  const product2 = insertProduct.run(
    seller.lastInsertRowid,
    technology.lastInsertRowid,
    'Clean Code',
    'A programming book in very good condition.',
    22.50,
    3,
    'https://placehold.co/300x400?text=Clean+Code'
  );

  insertProduct.run(
    seller.lastInsertRowid,
    history.lastInsertRowid,
    'Sapiens',
    'A used copy of Sapiens in good condition.',
    14.90,
    4,
    'https://placehold.co/300x400?text=Sapiens'
  );

  insertProduct.run(
    seller.lastInsertRowid,
    education.lastInsertRowid,
    'Introduction to Algorithms',
    'University textbook for computer science students.',
    30.00,
    2,
    'https://placehold.co/300x400?text=Algorithms'
  );

  db.prepare(`
    INSERT INTO favorites (user_id, product_id)
    VALUES (?, ?)
  `).run(
    buyer.lastInsertRowid,
    product1.lastInsertRowid
  );

  db.prepare(`
    INSERT INTO reviews
    (user_id, product_id, rating, comment)
    VALUES (?, ?, ?, ?)
  `).run(
    buyer.lastInsertRowid,
    product2.lastInsertRowid,
    5,
    'Very useful book and in excellent condition.'
  );

  console.log('Database seeded successfully.');
};

seedDatabase();