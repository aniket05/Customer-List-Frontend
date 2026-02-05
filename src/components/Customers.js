import React, { Component,useState,useEffect } from 'react'
import { connect,useDispatch,useSelector } from 'react-redux'
import {Row,Col,Table,Pagination}  from 'react-bootstrap'
import Navbar from '../layouts/NavbarforApp';
import {getCustomersdata} from '../redux/actions/CustActions';
import { setCustomers } from  '../redux/actions/CustActions'
import { customersData } from '../redux/reducers/CustomerReducer';




export const Customers = (props) => {      
    const dispatch  = useDispatch();    
    const customerdata = useSelector((state) => state.customerdata )
    const [page,setPage] = useState(0);
    const [pageSize,setPageSize] = useState(10);
    const [totalPages,setTotalPages] = useState(0);
    const [totalrecord,setTotalRecord] = useState(0);
    const [data,setData] = useState();
    const [errormsg,setErrorMsg] = useState({});
/*useEffect(() => {
   
    getCustomersdata(page,pageSize).then((rdata)=>{
   //  console.log(rdata.response);
     dispatch(setCustomers(rdata.response));
    
    });
     
}, []); */

useEffect(() => {
    setData(customerdata.content);
    setTotalRecord(customerdata.totalElements);

}, [customerdata]);

useEffect(() => {
    const pagesgroup = totalrecord/pageSize;
    const totalpages = Math.round(pagesgroup+0.4);
    setTotalPages(totalpages);
     
                     // on change total records
}, [totalrecord]);


useEffect(() => {
  
  // console.log(page); function for canging page on click page no 
  
    getCustomersdata(page,pageSize).then((rdata)=>{
        // console.log(rdata.response);
        dispatch(setCustomers(rdata.response));
});

}, [page]);

const getPage =  (pagegot) => {
    setPage(pagegot);

}


const nextPage = () => {
    let pagenext  = page + 1;
     if(pagenext < totalPages){

        setPage(pagenext)
     }
}


const prevPage = () => {
    let pageprev  = page - 1;
     if(pageprev != -1){
        setPage(pageprev)
     }
}

/*const customerlist = data.map((customer,count=1) =>  
                <tr key={count++}>
                <td>{count++}</td>
                <td>{customer.contactname}</td>
                <td>{customer.companyname}</td>
                <td>{customer.city}</td>
                </tr> 
  );   */

  const pageitems = []

  for (let i=0;i<totalPages;i++) {
    pageitems.push(<Pagination.Item  active ={(page===i) ? true : false  }     key={i} onClick={()=>getPage(i) } >{i+1}</Pagination.Item>)
  }
    
    return (
        <div>
              <Navbar/>
                <h2>Customer List  </h2>
                <Col style={{width:'90%',marginLeft: '3%' }}>
                    <Row>
                            <Table striped bordered hover responsive="sm">
                                    <thead>
                                        <tr>
                                        <th>#</th>
                                        <th>Customer ID</th>
                                        <th>Contact Name</th>
                                        <th>Company Name</th>
                                        <th>City</th>
                                        </tr>
                                    </thead>
                                    <tbody>  
                                      
                                  { (data)&& (data.map((customer,count=1) =>  
                                        (  <tr key={count++}>
                                            <td>{count++}</td>
                                            <td>{customer.customerID}</td>
                                            <td>{customer.contactname}</td>
                                            <td>{customer.companyname}</td>
                                            <td>{customer.city}</td>
                                            </tr> ))) }    

                                        {/*{customerlist}*/}
                                    </tbody>
                            </Table>
                            <span style={{fontSize:"0.7rem"}} >Total Records : { totalrecord  }</span>
                            <Pagination className="flex-wrap">
                            <Pagination.First onClick={() => setPage(0) }  />
                            <Pagination.Prev onClick={()=>prevPage()} /> 
                            {pageitems}
                           {/* <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>
                            <Pagination.Item>{555}</Pagination.Item>  */}
                            <Pagination.Next onClick={()=>nextPage()} />
                            <Pagination.Last onClick={() => setPage(totalPages-1) } />
                            </Pagination>
                    </Row>
                   </Col>
                  
        </div>
    )
 
}


export default Customers;
/*
 //console.log(props.userexpires.expdate);

const mapStateToProps = state => {
    return  { userexpires: state.userexpires };
};

const mapDispatchToProps = (dispatch) => {

 //return  { userexpires: (expires) => dispatch(setUserexipres(expires)) };
 return {};
};

export default connect(mapStateToProps)(Customers)

*/






/*
import PropTypes from 'prop-types'

Customers.propTypes = {
    props: PropTypes
} */

