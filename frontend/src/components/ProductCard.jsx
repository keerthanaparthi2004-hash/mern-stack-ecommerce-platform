import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className='product-card'>
      <Link to={`/product/${product._id}`}>
        <img
          src={product.image}
          alt={product.name}
          className='product-image'
        />
      </Link>

      <div className='product-body'>
        <Link to={`/product/${product._id}`} className='product-name'>
          {product.name}
        </Link>

        {product.category && (
          <p className='product-category'>{product.category}</p>
        )}

        <p className='product-price'>
          ₹{Number(product.price).toLocaleString('en-IN')}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;