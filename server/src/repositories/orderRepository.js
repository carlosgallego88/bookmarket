const db = require('../db/database');

const createOrder = (buyerId, address, items) => {
  const transaction = db.transaction(() => {
    if (!items || items.length === 0) {
      const error = new Error(
        'The order must contain at least one product'
      );

      error.status = 400;
      throw error;
    }

    const groupedItems = {};

    for (const item of items) {
      const productId = Number(item.product_id);
      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(productId) ||
        !Number.isInteger(quantity) ||
        quantity <= 0
      ) {
        const error = new Error(
          'Invalid product or quantity'
        );

        error.status = 400;
        throw error;
      }

      if (groupedItems[productId]) {
        groupedItems[productId] += quantity;
      } else {
        groupedItems[productId] = quantity;
      }
    }

    const preparedItems = [];
    let total = 0;

    const getProductStatement = db.prepare(`
      SELECT
        id,
        name,
        price,
        stock
      FROM products
      WHERE id = ?
    `);

    for (
      const [productId, quantity]
      of Object.entries(groupedItems)
    ) {
      const product =
        getProductStatement.get(productId);

      if (!product) {
        const error = new Error(
          `Product with id ${productId} does not exist`
        );

        error.status = 404;
        throw error;
      }

      if (product.stock < quantity) {
        const error = new Error(
          `Not enough stock for ${product.name}`
        );

        error.status = 409;
        throw error;
      }

      preparedItems.push({
        product_id: product.id,
        quantity,
        price: Number(product.price)
      });

      total +=
        Number(product.price) * quantity;
    }

    total = Number(
      total.toFixed(2)
    );

    const orderResult = db.prepare(`
      INSERT INTO orders
      (
        buyer_id,
        address,
        total,
        status
      )
      VALUES (?, ?, ?, 'pending')
    `).run(
      buyerId,
      address,
      total
    );

    const orderId =
      orderResult.lastInsertRowid;

    const insertItemStatement =
      db.prepare(`
        INSERT INTO order_items
        (
          order_id,
          product_id,
          quantity,
          price
        )
        VALUES (?, ?, ?, ?)
      `);

    const updateStockStatement =
      db.prepare(`
        UPDATE products
        SET stock = stock - ?
        WHERE id = ?
      `);

    for (const item of preparedItems) {
      insertItemStatement.run(
        orderId,
        item.product_id,
        item.quantity,
        item.price
      );

      updateStockStatement.run(
        item.quantity,
        item.product_id
      );
    }

    return {
      id: orderId,
      buyer_id: buyerId,
      address,
      total,
      status: 'pending',
      items: preparedItems
    };
  });

  return transaction();
};

const getOrdersByBuyer = (buyerId) => {
  const orders = db.prepare(`
    SELECT
      id,
      address,
      total,
      status,
      created_at
    FROM orders
    WHERE buyer_id = ?
    ORDER BY created_at DESC
  `).all(buyerId);

  const getItemsStatement =
    db.prepare(`
      SELECT
        order_items.id,
        order_items.product_id,
        products.name,
        products.image,
        order_items.quantity,
        order_items.price
      FROM order_items
      JOIN products
        ON order_items.product_id = products.id
      WHERE order_items.order_id = ?
    `);

  return orders.map(
    (order) => ({
      ...order,
      items:
        getItemsStatement.all(order.id)
    })
  );
};

const getOrdersBySeller = (sellerId) => {
  const rows = db.prepare(`
    SELECT
      orders.id AS order_id,
      orders.address,
      orders.status,
      orders.created_at,
      users.name AS buyer_name,
      users.email AS buyer_email,
      products.id AS product_id,
      products.name AS product_name,
      products.image AS product_image,
      order_items.quantity,
      order_items.price
    FROM order_items
    JOIN orders
      ON order_items.order_id = orders.id
    JOIN products
      ON order_items.product_id = products.id
    JOIN users
      ON orders.buyer_id = users.id
    WHERE products.seller_id = ?
    ORDER BY orders.created_at DESC
  `).all(sellerId);

  const groupedOrders = {};

  for (const row of rows) {
    if (!groupedOrders[row.order_id]) {
      groupedOrders[row.order_id] = {
        id: row.order_id,
        address: row.address,
        status: row.status,
        created_at: row.created_at,
        buyer_name: row.buyer_name,
        buyer_email: row.buyer_email,
        items: []
      };
    }

    groupedOrders[row.order_id].items.push({
      product_id: row.product_id,
      name: row.product_name,
      image: row.product_image,
      quantity: row.quantity,
      price: row.price
    });
  }

  return Object.values(
    groupedOrders
  ).map(
    (order) => ({
      ...order,

      seller_total: Number(
        order.items
          .reduce(
            (total, item) =>
              total +
              Number(item.price) *
                item.quantity,
            0
          )
          .toFixed(2)
      )
    })
  );
};

const sellerHasOrder = (
  sellerId,
  orderId
) => {
  const row = db.prepare(`
    SELECT orders.id
    FROM orders
    JOIN order_items
      ON orders.id =
        order_items.order_id
    JOIN products
      ON order_items.product_id =
        products.id
    WHERE orders.id = ?
      AND products.seller_id = ?
    LIMIT 1
  `).get(
    orderId,
    sellerId
  );

  return Boolean(row);
};

const updateOrderStatus = (
  orderId,
  status
) => {
  db.prepare(`
    UPDATE orders
    SET status = ?
    WHERE id = ?
  `).run(
    status,
    orderId
  );

  return db.prepare(`
    SELECT
      id,
      buyer_id,
      address,
      total,
      status,
      created_at
    FROM orders
    WHERE id = ?
  `).get(orderId);
};

module.exports = {
  createOrder,
  getOrdersByBuyer,
  getOrdersBySeller,
  sellerHasOrder,
  updateOrderStatus
};