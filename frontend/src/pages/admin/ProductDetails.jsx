import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asyncupdateproduct } from "../../store/actions/productActions";
import { asyncdeleteproduct } from "../../store/actions/productActions";

const ProductDetails = () => {
  const { id } = useParams();
   const { products } = useSelector((state) => state.productReducer);
const { users } = useSelector((state) => state.userReducer);
  const product = products?.find((product) => product.id == id);




  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      image: product?.image,
      title: product?.title,
      price: product?.price,
      description: product?.description,
      category: product?.category,
    },
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const UpdateProductHandler = (product) => {
    dispatch(asyncupdateproduct(id, product));
  };
  const DeleteHandler = () => {
    dispatch(asyncdeleteproduct(id));
    navigate("/products");
  };

  return product ? (
    <>
      <div className="w-full flex">
        <img
          className="w-1/2 h-1/2 object-cover"
          src={product.image}
          alt="product image"
        />
        <div className="px-4 w-1/2 h-1/2">
          <h1 className="text-5xl mb-2 mb-10">{product.title}</h1>
          <h1 className="text-3xl mb-10">&#8377;{product.price}</h1>
          <p>{product.description}</p>
          <div className="mt-10 flex gap-10">
            <button className="bg-yellow-500 px-10 py-1 text-2xl">
              Add to Cart
            </button>
            <button className="bg-yellow-500 px-10 py-1 text-2xl">
              Buy Now
            </button>
          </div>
        </div>
      </div>
      <hr />
      {users && users.isAdmin && (
        <form
          onSubmit={handleSubmit(UpdateProductHandler)}
          className=" mt-20 w-full flex flex-col"
        >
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
            placeholder="Enter description"
          ></textarea>
          <input
            {...register("category")}
            className="mb-3 border-b p-2 outline-0 text-2xl"
            type="text"
            placeholder="Enter Category"
          />
          <button className="px-2 py-2 bg-blue-400 text-white text-2xl">
            Update Product
          </button>

          <button
            className="mt-3 px-2 py-2 bg-red-400 text-white text-2xl"
            onClick={DeleteHandler}
          >
            Delete Product
          </button>
        </form>
      )}
    </>
  ) : (
    "Loading"
  );
};

export default ProductDetails;
