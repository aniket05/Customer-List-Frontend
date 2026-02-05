import React,{ useState } from 'react'
import {Nav} from 'react-bootstrap';
import { Link } from 'react-router-dom'

function SignOutLink() {
    const [activenow,setActive] = useState("About");
    return (
        <Nav className="me-auto">
         <Link role="button" onClick={()=>setActive("About")}  className ={(activenow==="About") ? "active nav-link": "nav-link"  }    to="/"> About</Link>
         
         <Link role="button" onClick={()=>setActive("Login")}  className ={(activenow==="Login") ? "active nav-link": "nav-link"  }    to="/login"> Login</Link>
          <Nav.Link href="#login">xyz</Nav.Link>    
          </Nav>
    )
}

export default SignOutLink
