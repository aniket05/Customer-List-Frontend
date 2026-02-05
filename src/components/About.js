import React from 'react'
import Card  from 'react-bootstrap/Card'
import Navbar from '../layouts/NavbarforApp';



const fun = (params) => {
    return "Welcome ,"
}




function About() {
    return (
        <div>
             <Navbar/>
             <Card style={{ width: '90%',margin: '4%',minHeight:'19rem'}}>
            <Card.Body>
                <Card.Title>About  </Card.Title> {/*Card Title*/}
                <Card.Text>
                {fun()}  This App Build with latest Tech Please login to Explore more about the working and user experience.
              
                </Card.Text>
            </Card.Body>
            </Card>   

        </div>
    )
}

export default About
