import { ActionTypes } from "../constants/action-types";

export const setUserexipres = (expires) => {
  return {
    type: ActionTypes.SET_USER_EXPIRES,
    payload: expires,
  };
};

export const selectedProduct = (product) => {
  return {
    type: ActionTypes.SELECTED_PRODUCT,
    payload: product,
  };
};
export const removeSelectedProduct = () => {
  return {
    type: ActionTypes.REMOVE_SELECTED_PRODUCT,
  };
};
