import React, { createContext, useContext, useReducer } from 'react';
const CartStateContext = createContext();
const CartDispatchContext = createContext();

function reducer(state, action){
  switch(action.type){
    case 'ADD':
      // if item exists, increase qty
      const idx = state.items.findIndex(i => i._id === action.payload._id);
      if(idx >= 0){
        const items = [...state.items];
        items[idx].qty += action.payload.qty || 1;
        return { ...state, items };
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: action.payload.qty || 1 }]};
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i._id !== action.payload) };
    case 'UPDATE_QTY':
      return { ...state, items: state.items.map(i => i._id === action.payload.id ? { ...i, qty: action.payload.qty } : i) };
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }){
  const [state, dispatch] = useReducer(reducer, { items: [] });
  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={state}>
        {children}
      </CartStateContext.Provider>
    </CartDispatchContext.Provider>
  );
}

export function useCart() { return useContext(CartStateContext); }
export function useCartDispatch() { return useContext(CartDispatchContext); }
