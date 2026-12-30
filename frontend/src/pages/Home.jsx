import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/thunks/productThunks';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const { userInfo } = useSelector((state) => state.auth);

  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');
  const [categories, setCategories] = useState([]);
  const [recommended, setRecommended] = useState([]);

  // Recommendation from backend
  useEffect(() => {
    let token = userInfo?.token;

    if (!token) {
      try {
        token = JSON.parse(
          localStorage.getItem('userInfo') || '{}'
        ).token;
      } catch {
        token = null;
      }
    }

    if (!token) {
      setRecommended([]);
      return;
    }

    const getRecommended = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/analytics/recommendations`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await res.json();
        setRecommended(Array.isArray(data) ? data.slice(0, 4) : []);
      } catch {
        setRecommended([]);
      }
    };

    getRecommended();
  }, [userInfo]);

  useEffect(() => {
    let request;

    const timer = setTimeout(() => {
      const params = {};

      if (keyword.trim()) {
        params.search = keyword.trim();
      }

      if (category) {
        params.category = category;
      }

      if (sort) {
        params.sort = sort;
      }

      request = dispatch(fetchProducts(params));

      request.unwrap()
        .then((data) => {
          if (!keyword.trim() && !category) {
            const list = Array.isArray(data)
              ? data
              : data.products || [];

            setCategories([
              ...new Set(
                list.map((product) => product.category).filter(Boolean)
              ),
            ]);
          }
        })
        .catch(() => {
          // Error is displayed using Redux state.
        });
    }, 300);

    return () => {
      clearTimeout(timer);
      request?.abort();
    };
  }, [dispatch, keyword, category, sort]);

  return (
    <div className='container'>
      {recommended.length > 0 && !keyword && !category && (
        <>
          <h1>Recommended for You</h1>

          <div className='products-grid'>
            {recommended.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>

          <h2 className='related-title'>Latest Products</h2>
        </>
      )}

      {recommended.length === 0 && <h1>Latest Products</h1>}

      <div className='filters'>
        <input
          type='text'
          placeholder='Search products...'
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value=''>All Categories</option>

          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value=''>Sort By</option>
          <option value='price-asc'>Price: Low to High</option>
          <option value='price-desc'>Price: High to Low</option>
          <option value='name-asc'>Name: A to Z</option>
          <option value='newest'>Newest</option>
        </select>
      </div>

      {loading ? (
        <p className='message'>Loading products...</p>
      ) : error ? (
        <p className='message error'>{error}</p>
      ) : products.length === 0 ? (
        <p className='message'>No products found</p>
      ) : (
        <div className='products-grid'>
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;