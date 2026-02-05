import { ActionTypes } from "../constants/action-types"
const initstate = {expdate:''}

export const userExpires = (state="",{type,payload}) => {

    switch (type) {
        case ActionTypes.SET_USER_EXPIRES:
            
            return  { expdate:payload }
            break;
    
        default:
            return state
            break;
    }

}

