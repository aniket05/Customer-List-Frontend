import React,{useEffect} from 'react'
import {Navbar,Nav,Container,Card} from 'react-bootstrap';
import SignedinLink from './SignedinLink';
import SignOutLink from './SignOutLink';
import { useNavigate,useLocation} from 'react-router-dom'
import { CheckTokenExpired } from '../utils/authUtility';
import authToken from "../utils/authToken"


function NavbarforApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = CheckTokenExpired();
  console.log(auth);

  if(localStorage.getItem('userObject') !==null) {
    var retrievedObject = localStorage.getItem('userObject');
    var data = JSON.parse(retrievedObject);
        authToken(data.token);
  }

  useEffect(() => {
    if(!auth){

         if(location.pathname==="/")
         navigate("/",{ replace: true });
        else
         navigate("/login",{ replace: true });
    }
    if((auth)&&(location.pathname==="/login")){
      navigate("/home",{ replace: true });
    }
  },[]);
  
    return (
        <Navbar  bg="navbarcustom" variant="dark"  expand="lg">
        <Container>
        <Navbar.Brand  href="#home">ReactRedux App Spring Boot Api</Navbar.Brand>
       { (auth) ? <SignedinLink/>  : <SignOutLink/> }
        </Container>
      </Navbar>  
    )
}

 {/* in simple form it looks as --->  <Navbar  bg="navbarcustom" variant="dark"  expand="lg">
    <Container>
    <Navbar.Brand  href="#home">ReactRedux App Spring Boot Api</Navbar.Brand>
    <Nav className="me-auto">
      <Nav.Link href="#home">Home</Nav.Link>
      <Nav.Link href="#features">Features</Nav.Link>
      <Nav.Link href="#pricing">Pricing</Nav.Link>
      <Nav.Link href="#logout" style={{position:'absolute',right:'1%'}} >Logout</Nav.Link>
    </Nav>
    </Container>
  </Navbar> */ }

export default NavbarforApp
