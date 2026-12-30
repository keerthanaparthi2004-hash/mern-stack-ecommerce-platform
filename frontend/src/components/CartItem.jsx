import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FaTrash } from 'react-icons/fa';

import {
  removeItemFromCart,
  updateCartQty,
} from '../redux/thunks/cartThunks';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const stock = Math.max(
    0,
    Math.floor(Number(item.countInStock ?? item.stock ?? 0))
  );

  return (
    <div className='cart-item'>
      <img
        src={item.image}
        alt={item.name}
        className='cart-image'
      />

      <div className='cart-details'>
        <Link to={`/product/${item._id}`}>
          {item.name}
        </Link>

        <p>₹{Number(item.price).toFixed(2)}</p>
      </div>

      {stock > 0 ? (
        <select
          aria-label='Quantity'
          value={item.qty}
          onChange={(e) =>
            dispatch(updateCartQty(item._id, Number(e.target.value)))
          }
        >
          {Array.from({ length: stock }, (_, index) => (
            <option key={index + 1} value={index + 1}>
              {index + 1}
            </option>
          ))}
        </select>
      ) : (
        <p>Out of stock</p>
      )}

      <button
        type='button'
        className='btn btn-danger btn-small'
        aria-label={`Remove ${item.name} from cart`}
        onClick={() => dispatch(removeItemFromCart(item._id))}
      >
        <FaTrash />
      </button>
    </div>
  );
};

export default CartItem;