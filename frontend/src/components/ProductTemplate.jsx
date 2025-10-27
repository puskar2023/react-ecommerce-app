import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from "react-redux";
import { asyncloadproducts } from "../store/actions/productActions";
import { asyncupdateuser } from "../store/actions/userActions";

const ProductTemplate = (props) => {
    const product = props.product;

     const dispatch = useDispatch();

  const users = useSelector((state) => state.userReducer.users);


    const AddtoCartHandler = (product) => {
        const copyuser = { ...users, cart: [...users.cart] };
        const x = copyuser.cart.findIndex((c) => c?.product?.id == product.id);
        if (x == -1) {
          copyuser.cart.push({ product, quantity: 1 });
        } else {
          copyuser.cart[x] = {
            product,
            quantity: copyuser.cart[x].quantity + 1,
          };
        }
    
        dispatch(asyncupdateuser(users.id, copyuser));
      };
  return (
     <div className="w-[31%] mr-3 mb-3 border shadow" key={product.id}>
        <img
          className="w-full h-[50vh] object-cover"
          src={product.image}
          alt=""
        />
        <h1>{product.title}</h1>
        <h1>{product.description.slice(0, 80)}...</h1>
        <div className="flex justify-between px-2 mt-2">
          <p>{product.price}</p>
          <button
            onClick={() => {
              AddtoCartHandler(product);
            }}
            className="active:scale-105 bg-blue-400 px-2 py-1"
          >
            Add to Cart
          </button>
        </div>
        <Link
          className="block w-full text-center"
          to={`/product/${product.id}`}
        >
          More info
        </Link>
      </div>
  )
}

export default ProductTemplate