import api from './api';

export const createOrder =
  async (orderData) => {
    const response =
      await api.post(
        '/orders',
        orderData
      );

    return response.data;
  };

export const getMyOrders =
  async () => {
    const response =
      await api.get(
        '/orders/mine'
      );

    return response.data;
  };

export const getSellerOrders =
  async () => {
    const response =
      await api.get(
        '/orders/seller'
      );

    return response.data;
  };

export const updateOrderStatus =
  async (
    orderId,
    status
  ) => {
    const response =
      await api.patch(
        `/orders/seller/${orderId}/status`,
        {
          status
        }
      );

    return response.data;
  };