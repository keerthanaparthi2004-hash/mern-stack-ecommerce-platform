import {
  addToCart,
  removeFromCart,
  updateQty,
  clearCart,
} from '../slices/cartSlice';

export const addItemToCart = (product, qty = 1) => (dispatch) => {
  dispatch(
    addToCart({
      _id: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      countInStock: product.countInStock || product.stock || 0,
      qty,
    })
  );
};

export const removeItemFromCart = (id) => (dispatch) => {
  dispatch(removeFromCart(id));
};

export const updateCartQty = (id, qty) => (dispatch) => {
  dispatch(updateQty({ id, qty }));
};

export const clearCartItems = () => (dispatch) => {
  dispatch(clearCart());
};