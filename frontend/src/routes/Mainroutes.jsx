import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";

import { useSelector } from "react-redux";
import { lazy } from "react";

const Login = lazy(()=> import('../pages/Login'))
const Products = lazy(()=> import('../pages/Products'))
const Cart = lazy(()=> import('../pages/Cart'))
const AuthWrapper = lazy(()=> import('./AuthWrapper'))
const PageNotFound = lazy(()=> import('../pages/PageNotFound'))
const UserProfile = lazy(()=> import('../pages/user/UserProfile'))
const ProductDetails = lazy(()=> import('../pages/admin/ProductDetails'))
const CreateProduct = lazy(()=> import('../pages/admin/CreateProduct'))
const Register = lazy(()=> import('../pages/Register'))
const UnAuthWrapper = lazy(()=> import('./UnAuthWrapper'))




const Mainroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Products />}></Route>
      <Route path="/products" element={<Products />}></Route>
      <Route path="/cart" element={<Cart />}></Route>
      <Route path="/login" element={<UnAuthWrapper><Login /></UnAuthWrapper>}></Route>
      <Route path="/register" element={<UnAuthWrapper><Register /></UnAuthWrapper>}></Route>

      <Route
        path="/admin/create-product"
        element={
          <AuthWrapper>
            <CreateProduct />
          </AuthWrapper>
        }
      ></Route>
      <Route
        path="/admin/user-profile"
        element={
          <AuthWrapper>
            <UserProfile />
          </AuthWrapper>
        }
      ></Route>
      <Route
        path="/product/:id"
        element={
          <AuthWrapper>
            <ProductDetails />
          </AuthWrapper>
        }
      ></Route>


      <Route
        path="/cart"
        element={
          <AuthWrapper>
            <Cart />
          </AuthWrapper>
        }
      ></Route>
      <Route path="*" element={<PageNotFound />}></Route>
    </Routes>
  );
};

export default Mainroutes;
