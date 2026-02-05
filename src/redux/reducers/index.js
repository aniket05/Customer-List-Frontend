import { combineReducers } from "redux";
import { productsReducer, selectedProductsReducer } from "./productsReducer";
import {userExpires} from "./userReducer";
import {customersData} from "./CustomerReducer"
const reducers = combineReducers({
  userexpires: userExpires,
   customerdata:customersData,
 // allProducts: productsReducer,
 // product: selectedProductsReducer,
});
export default reducers;
