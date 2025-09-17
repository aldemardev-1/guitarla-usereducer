import { db } from "../data/db";
import { CartItem, Guitar } from "../types";


export type CartActions = 
        { type: 'add-to-cart', payload: { item: Guitar } } |
        { type: 'remove-from-cart', payload: { id: Guitar['id'] } } |
        { type: 'decrease-quantity', payload: { id: Guitar['id'] } } |
        { type: 'increase-quantity', payload: { id: Guitar['id'] } } |
        { type: 'clear-cart' };


export type CartState = {
    data: Guitar[],
    cart: CartItem[],
}

const initialCart = () => {
    if( typeof window === 'undefined' ) return [];
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
}

export const initialState: CartState = {
    data: db,
    cart: initialCart(),
};

const MAX_ITEMS = 5;
const MIN_ITEMS = 1;

export const cartReducer = (
    state: CartState = initialState,
    action: CartActions
) => {
    if( action.type === 'add-to-cart' ){
        const itemExist = state.cart.find( (guitar) => guitar.id === action.payload.item.id );
        let updatedCart: CartItem[] = [];
        if( itemExist ){
            updatedCart = state.cart.map( (guitar) => {
                if( guitar.id !== action.payload.item.id) return guitar;
                const newQuantity = guitar.quantity + 1;
                if( newQuantity > MAX_ITEMS ) return guitar;
                return { ...guitar, quantity: newQuantity };
            });
        }else{
            const newItem: CartItem = { ...action.payload.item, quantity: 1 };
            updatedCart = [ ...state.cart, newItem ];
        }
        return {
            ...state,
            cart: updatedCart
        }
    }

    if( action.type === 'remove-from-cart' ){
        const updatedCart = state.cart.filter((guitar) => guitar.id !== action.payload.id );
        return {
            ...state,
            cart: updatedCart,
        }
    }

    if( action.type === 'decrease-quantity' ){
        const updatedCart = state.cart.map((guitar) => {
            if( guitar.id !== action.payload.id ) return guitar;
            const newQuantity = guitar.quantity - 1;
            if( newQuantity < MIN_ITEMS ) return guitar;
            return { ...guitar, quantity: newQuantity };
        })
        return {
            ...state,
            cart: updatedCart,
        }
    }

    if( action.type === 'increase-quantity' ){
        const updatedCart = state.cart.map((guitar) => {
            if( guitar.id !== action.payload.id ) return guitar;
            const newQuantity = guitar.quantity + 1;
            if( newQuantity > MAX_ITEMS ) return guitar;
            return { ...guitar, quantity: newQuantity };
        })
        return {
            ...state,
            cart: updatedCart,
        }
    }

    if( action.type === 'clear-cart' ){
        const updatedCart: CartItem[] = [];
        return {
            ...state,
            cart: updatedCart,
        }
    }

}
