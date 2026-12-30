import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CartItem from '../components/CartItem';
import { createOrder } from '../redux/thunks/orderThunks';
import { clearCartItems } from '../redux/thunks/cartThunks';
import { resetOrder } from '../redux/slices/orderSlice';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [address, setAddress] = useState('');

  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);
  const { loading, error, success } = useSelector(
    (state) => state.orders
  );

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  useEffect(() => {
    if (success) {
      dispatch(clearCartItems());
      dispatch(resetOrder());
      navigate('/orders');
    }
  }, [success, dispatch, navigate]);

  const placeOrderHandler = () => {
    if (!userInfo) {
      navigate('/login');
      return;
    }

    if (!address.trim()) {
      alert('Please enter your address');
      return;
    }

    dispatch(
      createOrder({
        products: cartItems.map((item) => ({
          product: item._id,
          quantity: item.qty,
        })),
        totalAmount,
        address,
      })
    );
  };

  return (
    <div className='container'>
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p className='message'>
          Your cart is empty <Link to='/'>Go Back</Link>
        </p>
      ) : (
        <div className='cart-layout'>
          <div>
            {cartItems.map((item) => (
              <CartItem key={item._id} item={item} />
            ))}
          </div>

          <div className='cart-summary'>
            <h2>
              Subtotal (
              {cartItems.reduce((acc, item) => acc + item.qty, 0)})
              items
            </h2>
            <h3>₹{totalAmount.toFixed(2)}</h3>

            {error && <p className='message error'>{error}</p>}

            <label>Delivery Address</label>
            <textarea
              rows='3'
              placeholder='Enter your address'
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />

            <button
              className='btn btn-block'
              disabled={loading}
              onClick={placeOrderHandler}
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;