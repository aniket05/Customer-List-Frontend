import { getCustomers } from "../service/mainservice";
import { ActionTypes } from "../constants/action-types";
import {useDispatch} from 'react-redux'


export const setCustomers = (customers) => {
    return {
      type: ActionTypes.SET_CUSTOMERS,
      payload: customers,
    };
  };



export const getCustomersdata = (page,pageSize) => {
   
    return new Promise((resolve,reject)=>{
        
       try{
       var data = getCustomers(page,pageSize);
         resolve(data);

        }
       catch(error){
            
            reject(error.response.data.message);
    
        }
    });

    
}
