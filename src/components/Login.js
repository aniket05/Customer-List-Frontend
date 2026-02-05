import React, { Component } from 'react'
//import { connect } from 'react-redux'
import {Form,Button,Alert} from 'react-bootstrap';
import Navbar from '../layouts/NavbarforApp';
import { Link,Navigate} from 'react-router-dom';
import axios from 'axios';
import { setUserexipres } from '../redux/actions/loginActions';
import {connect} from 'react-redux';
//import authToken from "../utils/authToken";
const api = axios.create({baseURL:'http://localhost:9090'});

export class Login extends Component {
constructor(props){
super(props);

}

state = {
    username:'',
    password:'',
    show:false,
    errormsg:'',
    login:false
}


 formvalupdate = event => {
    
    
   let  namegot = event.target.name;
   let  valuegot = event.target.value;
       
    this.setState({[namegot]: valuegot});
}

componentDidUpdate(){

  /*{ console.log(this.state) } */
}



formLogin = (e) => {
    e.preventDefault();
    

   // console.log(this.state);

    api.post('/authenticate',{username:this.state.username,password:this.state.password}).then((responce)=>{
       // console.log(responce);

        // Put the object into storage
        localStorage.setItem('userObject', JSON.stringify(responce.data));
          
        // Retrieve the object from storage
       //  var retrievedObject = localStorage.getItem('userObject');
          // const data1 = JSON.parse(retrievedObject);
         //  console.log(new Date(data1.expires).getTime());  // get time stamp of expiring token and check it with current time stamp
        // console.log('retrivedObject: ', JSON.parse(retrievedObject));
        //console.log(new Date().getTime());
        //window.location.reload();
        this.props.userexpires(responce.data.expires);
      //  authToken(responce.data.token)
        this.setState({...this.state,login:true})

        }).catch((error) => {
       this.setState({...this.state,show:true,errormsg:error.response.data.message});
       // console.log(error.response.data.message);
    });

}


 render() {

        return (
            <div>
                 <Navbar/>
                <h2>Login To  App</h2>
                <Form onSubmit={this.formLogin}  style={{ width: '40%',marginLeft:'20%',marginTop:'3%' }} >   
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>User Name</Form.Label>
                    <Form.Control onChange={this.formvalupdate} name="username" type="username" placeholder="Enter Username" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control onChange={this.formvalupdate}  name="password" type="password" placeholder="Password" />
                </Form.Group>
                <Button variant="primary" type="submit">
                    Submit
                </Button>
                     {(this.state.show)&&(
                            <Alert  style={{marginTop:"4%"}}  variant="danger" onClose={() => this.setState({...this.state,show:false})} dismissible>
                                <Alert.Heading>Oh snap! You got an error!</Alert.Heading>
                                <p>
                                {this.state.errormsg}
                                </p>
                            </Alert>)
                         }
                </Form>
                {this.state.login && (
                     <Navigate to="/home" replace={true} />
                )}
            </div>
        )
    }
}

const mapStateToProps = state => {
    return  { userexpires: state.userexpires };
};

const mapDispatchToProps = (dispatch) => {

 return  { userexpires: (expires) => dispatch(setUserexipres(expires)) };
};

export default connect(mapStateToProps, mapDispatchToProps)(Login)
