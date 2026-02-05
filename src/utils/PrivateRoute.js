import { Route} from 'react-router-dom';
import {Navigate } from 'react-router-dom'
import { CheckTokenExpired } from './authUtility';

 function PrivateRoute({ path:Path,element: Component, ...rest }) {


     const auth = CheckTokenExpired();
    

    return auth ? <Route  path={Path} element={<Component/>}/> : <Navigate to="/"/>
}

export default PrivateRoute
