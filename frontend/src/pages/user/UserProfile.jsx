import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { useNavigate } from "react-router-dom";
import {asynclogoutuser, asyncupdateuser, asyncdeleteuser} from '../../store/actions/userActions';


const UserProfile = () => {
  const { users } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      username: users?.username,
      email: users?.email,
      password: users?.password,
    },
  });

  const UpdateUserHandler = (user) => {
    dispatch(asyncupdateuser(users.id, user));
  };
  const LogoutHandler = () => {
    dispatch(asynclogoutuser());
    navigate('/products');
    
  };
  const DeleteHandler = () => {
    dispatch(asyncdeleteuser(users.id));
    navigate('/login');
    
  };
  return (
    <div>
        <form
          onSubmit={handleSubmit(UpdateUserHandler)}
          className=" mt-20 w-full flex flex-col"
        >
          <input
            {...register("username")}
            className="mb-3 border-b p-2 outline-0 text-2xl"
            type="text"
          />
          <input
            {...register("email")}
            className="mb-3 border-b p-2 outline-0 text-2xl"
            type="email"
          />
          <input
            {...register("password")}
            className="mb-3 border-b p-2 outline-0 text-2xl"
            type="password"
          />
          <button className="px-2 py-2 bg-blue-400 text-white text-2xl">
            Update Profile
          </button>

          <button
            className="mt-3 px-2 py-2 bg-red-400 text-white text-2xl"
            onClick={LogoutHandler}
          >
            Logout
          </button>
          <button
            className="mt-3 px-2 py-2 bg-red-400 text-white text-2xl"
            onClick={DeleteHandler}
          >
            Delete Account
          </button>
        </form>
    </div>
  )
}

export default UserProfile