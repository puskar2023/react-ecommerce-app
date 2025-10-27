import React, { useEffect } from 'react'
import axios from './api/axiosconfig';
// import { asyncgetusers } from './store/userActions';
import { useDispatch, useSelector } from 'react-redux';
import Mainroutes from './routes/Mainroutes';
import Nav from './components/Nav';
import { asynccurrentuser } from './store/actions/userActions';
//import { asyncloadproducts } from './store/actions/productActions';
const App = () => {
  // const data = useSelector((state)=>state);
  const dispatch = useDispatch();
  const {users} = useSelector((state)=> state.userReducer);
    const {products} = useSelector((state)=> state.productReducer)

  // console.log(data);
  useEffect(()=>{
    !users && dispatch(asynccurrentuser());
  }, [users]);



  return (
    <div className='px-[10%] text-white w-screen bg-gray-800'>
      <Nav />
      <Mainroutes />
    </div>
  )
}

export default App