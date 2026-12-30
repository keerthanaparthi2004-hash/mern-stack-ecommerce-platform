import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyOrders } from '../redux/thunks/orderThunks';

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector(
    (state) => state.orders
  );

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  return (
    <div className='container'>
      <h1>My Orders</h1>

      {loading ? (
        <p className='message'>Loading...</p>
      ) : error ? (
        <p className='message error'>{error}</p>
      ) : orders.length === 0 ? (
        <p className='message'>
          No orders found <Link to='/'>Shop Now</Link>
        </p>
      ) : (
        <div className='orders-list'>
          {orders.map((order) => (
            <div key={order._id} className='order-card'>
              <p>
                <strong>Order ID:</strong> {order._id}
              </p>
              <p>
                <strong>Date:</strong>{' '}
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
              <p>
                <strong>Address:</strong> {order.address}
              </p>
              <p>
                <strong>Status:</strong> {order.status}
              </p>
              <p>
                <strong>Total:</strong> ₹{order.totalAmount}
              </p>

              <div className='order-products'>
                {order.products?.map((item, index) => (
                  <p key={index}>
                    {item.product?.name || 'Product'} x {item.quantity}
                    {item.product?.price
                      ? ` - ₹${item.product.price * item.quantity}`
                      : ''}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;