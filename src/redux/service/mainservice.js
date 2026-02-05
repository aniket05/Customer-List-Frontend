import axios from 'axios';

const api = axios.create({baseURL:'http://localhost:9090'});


export const  getCustomers = (page,pageSize) => {
  
  
  return axios.get('http://localhost:9090/customers/pagination/'+page+'/'+pageSize).then((responce)=>{

        return responce.data;
    }).catch((error)=>{

          return error;

    });
 
}

