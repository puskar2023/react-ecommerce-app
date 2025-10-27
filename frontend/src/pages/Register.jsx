import React from "react";
import {useForm} from 'react-hook-form';
import {nanoid} from 'nanoid';
import {Link, Navigate} from 'react-router-dom';
import {useDispatch} from 'react-redux';
import { asyncregisteruser } from "../store/actions/userActions";
import { useNavigate } from "react-router-dom";
const Register = () => {
  const { register, handleSubmit, reset } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const RegisterHandler = (user) =>{
    user.id = nanoid();
    user.isAdmin = false;
    user.cart = [];
    dispatch(asyncregisteruser(user));
    navigate('/login');
  }

  
  return (
    <form onSubmit={handleSubmit(RegisterHandler)} className="flex flex-col w-1/2">
      <input 
      {...register("username")}
        className="mb-3 border-b p-2 outline-0 text-2xl"
        type="text"
        placeholder="Enter UserName"
      />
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
        <button className="px-2 py-2 bg-blue-400 text-white text-2xl">Register</button>
        <p className="mt-5">
          Already have an account? <Link className="text-blue-400" to="/login">Login</Link>
        </p>
        
    </form>
  );
};

export default Register;
