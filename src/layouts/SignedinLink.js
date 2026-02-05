import React,{ useState,useEffect } from 'react'
import {Navbar,Nav,Container,Card} from 'react-bootstrap';
import { Link,useNavigate,useLocation } from 'react-router-dom'
import { CheckTokenExpired } from '../utils/authUtility';




function SignedinLink(props) {
    const navigate = useNavigate();
   // const location = useLocation();
    //console.log(location.pathname);
    const [activenow,setActive] = useState("Home");

    useEffect(() => {
     
        const auth = CheckTokenExpired();
         if(!auth){
              logoutAction();
              console.log("auto logout");
         }
           
       }, [activenow]);
     

    // useEffect( ()=>{
       // console.log("hello");
        //navigate("/home");
   // },[]);  // use effect only calls once if it is []  , when state change tiggure use this -> [activenow]

   const logoutAction = () => {
    localStorage.clear(); 
    navigate("/",{ replace: true });
   // window.location.reload();
   }

    return (<Nav className="me-auto">
        <Link role="button" onClick={()=>setActive("Home")}  className ={(activenow==="Home") ? "active nav-link": "nav-link"  }    to="/home"> Home</Link>
        <Link role="button" onClick={()=>setActive("Customers") }   className ={(activenow==="Customers") ? "active nav-link": "nav-link"  }   to="/customers">Customer List</Link>
          <Nav.Link href="#pricing">Pricing</Nav.Link>
          <Nav.Link  onClick={()=>logoutAction()} style={{position:'absolute',right:'1%'}} >Logout</Nav.Link>
          </Nav>
    )
}

export default SignedinLink
