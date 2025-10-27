import React from "react";
import { useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import {asynclogoutuser} from '../store/actions/userActions'
const Nav = () => {
  const user = useSelector((state) => state.userReducer.users);


  return (
    <div className="flex justify-center items-center gap-x-5 p-10">
      <NavLink className={(e) => (e.isActive ? "text-red-400" : "")} to="/">
        Home
      </NavLink>
      {user ? (
        <>
        {user && user?.isAdmin && <NavLink to="/admin/create-product">Create Product</NavLink>}
          <NavLink to='/cart'>Cart</NavLink>
          <NavLink to='/admin/user-profile'>Settings</NavLink>
        </>
        
      ) : (
        <>
          <NavLink
            className={(e) => (e.isActive ? "text-red-400" : "")}
            to="/login"
          >
            Login
          </NavLink>
        </>
      )}

      {/* <NavLink to='/admin/update-product/:id'>Update Product</NavLink>
        <NavLink to='/admin/delete-product/:id'>delete Product</NavLink> */}
    </div>
  );
};

export default Nav;
