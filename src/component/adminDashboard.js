import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { NavDropdown } from "react-bootstrap";
import {useParams} from 'react-router-dom';
import responseData from "./response";
import { BASE_URL } from "./config";
import {Link} from 'react-router-dom';
const moment = require("moment");

const AdminDashboard = () => {
  const navigat=useNavigate();
  const loginUser=localStorage.getItem("loggedUser");
  const {id}=useParams();
  const[result,setResult]=useState({
    success:'',
    errorMsg:'',
    content:''
   });

   
  function logout(){
    const result=axios.post(BASE_URL+"users/logout","")
        .then((result)=>{           
            if(result.data==responseData.LOGOUT) {
                Swal.fire(responseData.LOGOUT);  
                navigat("/");    
            }     
           }).catch((err) => {
            console.log(err)
        }) 
     }

  return(
    <div>
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
    <div className="container-fluid">
    <a className="navbar-brand" href="#">Admin Dashboard</a>
    
    <NavDropdown title={loginUser}>
            <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
    </NavDropdown>
   </div>
  </nav> 
  <div className="py-4">		
			
			</div>

  </div>
); 
};

export default AdminDashboard;