
import { Link} from "react-router-dom";
import useHistory from "react-router-dom";
import AddUser from "./addUsers";
import { NavDropdown } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import {useEffect,useState} from "react";
import { BASE_URL } from "./config";

const Navbar=()=>{
    const navigat=useNavigate();
    const loginUser=localStorage.getItem("loggedUser");
   
  const [auth,setAuth]= useState(false);
    
 useEffect(()=>{
    axios.get("")
    .then((result)=>{   
    if(result.data=='success'){
        setAuth(true);
        Swal.fire("You are authorized"); 
    }      
    else{
        setAuth(false);
        Swal.fire("You are not authorized"); 
        navigat("/"); 
    }
       }).catch((err) => {
        console.log(err)
    }) 
   },[]);


function logout(){
    const result=axios.post(BASE_URL+"users/logout","")
        .then((result)=>{           
            if(result.data=='Successfully Logout') {
                Swal.fire(result.data);  
                navigat("/");    
            }    
              
           }).catch((err) => {
            console.log(err)
        }) 
}

function userAdd(){
    navigat("/UserList"); 
}
 
function changePassword(){
    navigat("/UserPassChange"); 
}

function paymentRequestList(){
    navigat("/payment-requests");
}
    return(
        <div>
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
        <a className="navbar-brand" href="#">Admin Dashboard</a>
        
        <NavDropdown title="Add member">
            <NavDropdown.Item onClick={userAdd}> Add Member</NavDropdown.Item>
        </NavDropdown>
        <NavDropdown title="Payment Request">
            <NavDropdown.Item onClick={paymentRequestList}> Payment Request List</NavDropdown.Item>
        </NavDropdown>
        
        <NavDropdown title="User Setting">
            <NavDropdown.Item onClick={userAdd}>Add User</NavDropdown.Item>
            <NavDropdown.Item onClick={changePassword}>User Password Change</NavDropdown.Item>
        </NavDropdown>
        <NavDropdown title={loginUser}>
            <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
        </NavDropdown>
       </div>
      </nav> 
        
      </div>
    );   
};

export default Navbar;