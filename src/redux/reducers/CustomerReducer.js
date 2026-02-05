import { ActionTypes } from "../constants/action-types"
const initstate = {}

export const customersData  = (state=[],{type,payload}) => {

    switch (type) {
        case ActionTypes.SET_CUSTOMERS:
            
            return   payload 
            break;
    
        default:
            return state
            break;
    }

}