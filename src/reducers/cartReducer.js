const initialCartState = {
  items: [],
};

const cartReducer = (state = initialCartState, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
          },
        ],
      };
    }
    case "REMOVE_ITEM": {
      const product = action.payload;
      return {
        ...state,
        items: state.items.filter((item) => item.id !== product.id),
      };
    }

    case "INCREASE_QUANTITY":{
      const product = action.payload;
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      };}
    case "DECREASE_QUANTITY": {
      const product = action.payload;
      const updatedItems = state.items.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      );

      return {
        ...state,
        items: updatedItems.filter((item) => item.quantity > 0),
      };
    }
    case "CLEAR_CART":
      return {
        ...state,
        items: [],
      };
    default:
      return state;
  }
};

export { initialCartState, cartReducer };
