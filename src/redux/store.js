import { createStore } from "redux";

import reducers from "./reducers/index";
//import authToken from "../utils/authToken"

const store = createStore(
  reducers,
  {},
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

/*if(localStorage.getItem('userObject') !==null) {
  var retrievedObject = localStorage.getItem('userObject');
  var data = JSON.parse(retrievedObject);
      authToken(data.token);
}*/

export default store;
