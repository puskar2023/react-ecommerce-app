import React from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { asyncupdateuser } from "../store/actions/userActions";
const Cart = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.productReducer.products);
  const users = useSelector((state) => state.userReducer.users);

  const IncreaseQuantityHandler = (product) =>{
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
  }
  const DecreaseQuantityHandler = (product) =>{
    const copyuser = { ...users, cart: [...users.cart] };
    const x = copyuser.cart.findIndex((c) => c?.product?.id == product.id);
    if(copyuser.cart[x].quantity>1){
      copyuser.cart[x] = {
        product,
        quantity: copyuser.cart[x].quantity - 1,
      };
    }else{
      copyuser.cart.splice(x,1);
    }
      dispatch(asyncupdateuser(users.id, copyuser));
    }
  const cartItems = users.cart.map((c) => (
    <li className="border rounded px-10 py-5 flex items-center justify-between" key={c.product.id}>
      <img
        className="h-[7vmax] w-[7vmax] object-cover mr-10"
        src={c.product.image}
        alt=""
      />
      <span>{c.product.title}</span>
      <span>{c.product.price}</span>
      <p>
        <button onClick={()=>DecreaseQuantityHandler(c.product)} className="text-xl">-</button>
        <span className="mx-3 px-3 py-2 bg-gray-700">{c.quantity}</span>
        <button onClick={()=>IncreaseQuantityHandler(c.product)} className="text-xl">+</button>
      </p>
    </li>
  ));
  return <ul className="flex flex-col gap-10">{cartItems}</ul>;
};

export default Cart;
