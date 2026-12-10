const orderRepository =
  require('../repositories/orderRepository');

const create = (req, res) => {
  try {
    const {
      address,
      items
    } = req.body;

    if (
      !address ||
      !address.trim()
    ) {
      return res.status(400).json({
        error:
          'Address is required'
      });
    }

    if (
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        error:
          'The cart cannot be empty'
      });
    }

    const order =
      orderRepository.createOrder(
        req.user.id,
        address.trim(),
        items
      );

    return res.status(201).json({
      message:
        'Order created successfully',
      order
    });
  } catch (error) {
    console.error(error);

    if (error.status) {
      return res
        .status(error.status)
        .json({
          error: error.message
        });
    }

    return res.status(500).json({
      error:
        'Could not create the order'
    });
  }
};

const getMyOrders = (req, res) => {
  try {
    const orders =
      orderRepository.getOrdersByBuyer(
        req.user.id
      );

    return res.status(200).json(
      orders
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not retrieve your orders'
    });
  }
};

const getSellerOrders = (
  req,
  res
) => {
  try {
    const orders =
      orderRepository.getOrdersBySeller(
        req.user.id
      );

    return res.status(200).json(
      orders
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not retrieve seller orders'
    });
  }
};

const updateStatus = (
  req,
  res
) => {
  try {
    const orderId =
      Number(req.params.orderId);

    const {
      status
    } = req.body;

    const allowedStatuses = [
      'pending',
      'shipped',
      'delivered'
    ];

    if (
      !Number.isInteger(orderId)
    ) {
      return res.status(400).json({
        error:
          'Invalid order id'
      });
    }

    if (
      !allowedStatuses.includes(
        status
      )
    ) {
      return res.status(400).json({
        error:
          'Invalid order status'
      });
    }

    const hasAccess =
      orderRepository.sellerHasOrder(
        req.user.id,
        orderId
      );

    if (!hasAccess) {
      return res.status(403).json({
        error:
          'You cannot modify this order'
      });
    }

    const updatedOrder =
      orderRepository.updateOrderStatus(
        orderId,
        status
      );

    return res.status(200).json({
      message:
        'Order status updated successfully',
      order: updatedOrder
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        'Could not update order status'
    });
  }
};

module.exports = {
  create,
  getMyOrders,
  getSellerOrders,
  updateStatus
};