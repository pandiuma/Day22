import { INCREMENT, DECREMENT, RESET, ADD_USER } from "./actionTypes";

export const increment = () => ({ type: INCREMENT });

export const decrement = () => ({ type: DECREMENT });

export const reset = () => ({ type: RESET });

export const addUser = (user) => ({
    type: ADD_USER,
    payload: user,
});