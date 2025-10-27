import React from 'react'
import { useState, useEffect } from 'react';
import axios from "../api/axiosconfig";
import { useDispatch, useSelector } from "react-redux";
import { loadlazyproduct } from "../store/reducers/productSlice";

const useInfiniteProducts = () => {
    const dispatch = useDispatch();
    const {products} = useSelector((state)=>state.productReducer);
  const [hasMore, sethasMore] = useState(true);
      const fetchproducts = async () => {
        try {
          const { data } = await axios.get(
            `/products?_start=${products.length}&_limit=6`
          );
          if (data.length === 0) {
            sethasMore(false);
          } else {
            sethasMore(true);
            dispatch(loadlazyproduct(data));
          }
        } catch (error) {
          console.log(error);
        }
      };
        useEffect(() => {
          fetchproducts();
        }, []);
  return {products,hasMore,fetchproducts};
}

export default useInfiniteProducts;