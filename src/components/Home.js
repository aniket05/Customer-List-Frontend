import React, { Component } from 'react'
import Card  from 'react-bootstrap/Card'
import logo from '../logo.svg'
import Navbar from '../layouts/NavbarforApp';

export class Home extends Component {
    render() {
        return (
            <div>
                 <Navbar/>
            <Card style={{ width: '90%',margin: '4%',minHeight:'19rem'}}>
            <Card.Body>
                <Card.Title>{this.props.hometitle} </Card.Title> {/*Card Title*/}
                <Card.Text>
                This App is Developed in React Redux Frontend code , Backend  Rest Api ( Spring Boot ).
                </Card.Text>
                <Card.Img variant="bottom" src={logo} style={{width:"18rem"}} />
            </Card.Body>
            </Card>   

            </div>
        )
    }
}

export default Home
