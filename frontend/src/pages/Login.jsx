import React from "react";
import {useForm} from 'react-hook-form';
import {nanoid} from 'nanoid';
import {Link, useNavigate} from 'react-router-dom';
import { useDispatch } from "react-redux";
import { asyncloginuser } from "../store/actions/userActions";
const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { register, handleSubmit, reset } = useForm();
  
  
  
  const LoginHandler = (user) =>{
    dispatch(asyncloginuser(user));
    navigate('/products');
  }


  return (
    <form onSubmit={handleSubmit(LoginHandler)} className="flex flex-col w-1/2">
      <input
      {...register("email")}
        className="mb-3 border-b p-2 outline-0 text-2xl"
        type="email"
        placeholder="Enter Email"
      />
      <input
      {...register("password")}
        className="mb-3 border-b p-2 outline-0 text-2xl" 
        type="password"
        placeholder='Enter Password'/>
        <button className="px-2 py-2 bg-blue-400 text-white text-2xl">Login</button>
        <p className="mt-5">
          Don't have an account? <Link className="text-blue-400" to="/register">Register</Link>
        </p>
        
    </form>
  );
};

export default Login;
