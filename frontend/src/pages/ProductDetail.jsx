import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { fetchProductById } from '../redux/thunks/productThunks';
import { addItemToCart } from '../redux/thunks/cartThunks';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [qty, setQty] = useState(1);
  const [related, setRelated] = useState([]);

  const { product, loading, error } = useSelector(
    (state) => state.products
  );

  const { cartItems } = useSelector((state) => state.cart);

  useEffect(() => {
    setQty(1);
    window.scrollTo(0, 0);

    if (id) {
      dispatch(fetchProductById(id));
    }
  }, [dispatch, id]);

  // Recommendation: same category products
  useEffect(() => {
    if (!product || product._id !== id || !product.category) return;

    const getRelated = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/products?category=${encodeURIComponent(product.category)}`
        );
        const data = await res.json();
        const list = data.products || data || [];
        setRelated(
          list.filter((item) => item._id !== id).slice(0, 4)
        );
      } catch {
        setRelated([]);
      }
    };

    getRelated();
  }, [product, id]);

  const stock = Number(
    product?.stock ?? product?.countInStock ?? 0
  );

  const existingItem = cartItems.find(
    (item) => item._id === id
  );

  const existingQty = Number(existingItem?.qty || 0);
  const availableQty = Math.max(0, stock - existingQty);

  const addToCartHandler = () => {
    if (!product || qty < 1 || qty > availableQty) return;

    dispatch(addItemToCart(product, existingQty + qty));
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className='container'>
        <p className='message'>Loading product...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className='container'>
        <p className='message error'>{error}</p>
        <Link to='/'>Back to Products</Link>
      </div>
    );
  }

  if (!product || product._id !== id) {
    return (
      <div className='container'>
        <p className='message'>Product not available.</p>
        <Link to='/'>Back to Products</Link>
      </div>
    );
  }

  return (
    <div className='container'>
      <Link to='/' className='back-link'>
        ← Back to Products
      </Link>

      <div className='product-detail'>
        <img
          src={product.image}
          alt={product.name}
          className='detail-image'
        />

        <div className='detail-info'>
          <h1>{product.name}</h1>

          {product.category && (
            <p>Category: {product.category}</p>
          )}

          <p>{product.description}</p>

          <h2 className='product-price'>
            ₹{Number(product.price).toLocaleString('en-IN')}
          </h2>

          <p>
            Status: {stock > 0 ? 'In Stock' : 'Out of Stock'}
          </p>

          {availableQty > 0 && (
            <div className='qty-row'>
              <label htmlFor='quantity'>Qty</label>

              <select
                id='quantity'
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
              >
                {Array.from(
                  { length: availableQty },
                  (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  )
                )}
              </select>
            </div>
          )}

          <button
            className='btn'
            disabled={availableQty === 0}
            onClick={addToCartHandler}
          >
            {stock <= 0
              ? 'Out of Stock'
              : availableQty === 0
                ? 'Maximum quantity in cart'
                : 'Add to Cart'}
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <>
          <h2 className='related-title'>You May Also Like</h2>

          <div className='products-grid'>
            {related.map((item) => (
              <Link
                key={item._id}
                to={`/product/${item._id}`}
                className='product-card'
              >
                <img src={item.image} alt={item.name} />
                <div className='product-body'>
                  <div className='product-name'>{item.name}</div>
                  <div className='product-category'>
                    {item.category}
                  </div>
                  <div className='product-price'>
                    ₹{Number(item.price).toLocaleString('en-IN')}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ProductDetail;