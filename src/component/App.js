import React from 'react';
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Navbar from './navbar';
import AddUser from './addUsers';
import MemberDashboard from './memberDashboard';
import Login  from './Login';
import UserPassChange from './userPassChange';
import UserList from './userList';
import EditUser from './editUser';
import AdminDashboard from './adminDashboard';
import AdminNavbar from './adminNavbar';
import PaymentRequestList from "./PaymentRequestList";
import PaymentRequestInvoice from "./paymentRequestInvoice"

function App() {
  return (
    <div>
         <Router>
        <Routes >
          <Route exact path="/navbar" element={<Navbar/>}/>
          <Route exact path="/adminNavbar" element={<AdminNavbar/>}/>
          <Route exact path="/memberDashboard" element={<MemberDashboard/>}/>
          <Route exact path="/addUsers" element={<AddUser/>}/>
          <Route exact path="/userList" element={<UserList/>}/>
          <Route exact path="/editUser/:id" element={<EditUser/>}/>
          <Route exact path="/userPassChange" element={<UserPassChange/>}/>
          <Route exact path="/adminDashboard/:id" element={<AdminDashboard/>}/>
          <Route exact path="/memberDashboard/:id" element={<MemberDashboard/>}/>
          <Route path="/payment-requests" element={<PaymentRequestList />} />
          <Route path="/payment-request-invoice" element={<PaymentRequestInvoice />} />
          
          <Route exact path="/" element={<Login />} />
        </Routes>
      </Router>
      
    </div>
  );
}

export default App;
