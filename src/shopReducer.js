export const initialState = {
  total: 0,
  products: [],
};

const shopReducer = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case "ADD_TO_CART":
      console.log("ADD_TO_CART", payload);

      return {
        ...state,
        products: [...state.products, payload],
        total: state.total + payload.price,
      };

    case "REMOVE_FROM_CART": {
      const productId = action.payload;
      const productToRemove = state.products.find(
        (product) => product.id === productId,
      );

      return {
        ...state,
        products: state.products.filter((product) => product.id !== productId),
        total: state.total - productToRemove.price,
      };
    }

    case "UPDATE_PRICE":
      console.log("UPDATE_PRICE", payload);

      return {
        ...state,
        total: payload.total,
      };
    default:
      state;
  }
};

export default shopReducer;
