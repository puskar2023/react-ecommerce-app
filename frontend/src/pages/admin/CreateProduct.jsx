import React from 'react'
import {useForm} from 'react-hook-form';
import {nanoid} from 'nanoid';
import {Link, Navigate} from 'react-router-dom';
import {useDispatch} from 'react-redux';

import { useNavigate } from "react-router-dom";
import { asynccreateproduct } from '../../store/actions/productActions';

const CreateProduct = () => {
  const { register, handleSubmit, reset } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const CreateProductHandler = (product) =>{
    product.id = nanoid();
    dispatch(asynccreateproduct(product));
    navigate('/products');
    
    // dispatch(asyncregisteruser(product));
  }

  return (
    <form onSubmit={handleSubmit(CreateProductHandler)} className="flex flex-col w-1/2">
      
      <input 
      {...register("image")}
        className="mb-3 border-b p-2 outline-0 text-2xl"
        type="url"
        placeholder="image url"
      />
      <input 
      {...register("title")}
        className="mb-3 border-b p-2 outline-0 text-2xl"
        type="text"
        placeholder="title"
      />
      <input
      {...register("price")}
        className="mb-3 border-b p-2 outline-0 text-2xl"
        type="number"
        placeholder="price"
      />
      <textarea
      {...register("description")}
        className="mb-3 border-b p-2 outline-0 text-2xl" 
        type="text"
        placeholder='Enter description'></textarea>
        <input 
      {...register("category")}
        className="mb-3 border-b p-2 outline-0 text-2xl"
        type="text"
        placeholder="Enter Category"
      />
        <button className="px-2 py-2 bg-blue-400 text-white text-2xl">Create Product</button>
        
    </form>
  )
}

export default CreateProduct