import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { logout } from '../redux/slices/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);

  const userName = userInfo?.user?.name || userInfo?.name;

  const logoutHandler = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className='navbar'>
      <Link to='/' className='logo'>
        ShopKart
      </Link>

      <nav className='nav-links'>
        <Link to='/'>Home</Link>
        <Link to='/contact'>Contact</Link>

        <Link to='/cart' className='cart-link'>
          <FaShoppingCart /> Cart
          {cartItems.length > 0 && (
            <span className='cart-badge'>
              {cartItems.reduce((acc, item) => acc + item.qty, 0)}
            </span>
          )}
        </Link>

        {userInfo ? (
          <>
            <Link to='/orders'>Orders</Link>
            <span className='nav-user'>
              <FaUser /> {userName}
            </span>
            <button className='btn btn-small' onClick={logoutHandler}>
              Logout
            </button>
          </>
        ) : (
          <Link to='/login'>
            <FaUser /> Login
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Navbar;