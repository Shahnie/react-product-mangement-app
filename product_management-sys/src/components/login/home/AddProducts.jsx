import React, { useContext, useState } from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { MdDescription } from 'react-icons/md';
import { productContext } from "../../../App";
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddProducts = () => {
  const navigate = useNavigate();
  const { product, setproduct } = useContext(productContext)
  const [input, setinput] = useState({ brand: " ", category: "", title: " ", description: " ", stock: " ", price: " ", rating: " " });

  const getInput = (e) => {
    setinput({ ...input, [e.target.name]: e.target.value });
  };
  //console.log(input);

  const addProducts = (e) => {
    e.preventDefault();
    const newtabledata = ([...product, input])
    setproduct(newtabledata);
    toast.success(input.title+" Created successfully!", {
      position: "top-right",
      autoClose: 3000,
      theme: "colored",
    });
    setTimeout(() => {
    navigate("/Home");
  }, 5500);

    console.log(newtabledata);
    
    
  }
  return (
    <div><h1 className='text-center mt-4'>AddProducts</h1>


      <Form className='w-50 m-auto' onSubmit={addProducts}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Brand</Form.Label>
          <Form.Control type="text" placeholder="Enter Brand Name" onChange={getInput} name="brand" />
          <Form.Label>Category</Form.Label>
          <Form.Control type="text" placeholder="Enter Category Name" onChange={getInput} name="category" />
          <Form.Label>Title</Form.Label>
          <Form.Control type="text" placeholder="Enter Title" onChange={getInput} name="title" />
          <Form.Label>Description</Form.Label>
          <Form.Control type="text" placeholder="Describe the product" onChange={getInput} name="description" />
          <Form.Label>Stock</Form.Label>
          <Form.Control type="text" placeholder="Enter Available number of stock" onChange={getInput} name="stock" />
          <Form.Label>Price</Form.Label>
          <Form.Control type="text" placeholder="Enter the price" onChange={getInput} name="price" />
          <Form.Label>Rating</Form.Label>
          <Form.Control type="text" placeholder="Enter Rating" onChange={getInput} name="rating" />


        </Form.Group>

        <Button variant="primary" type="submit" >
          Create
        </Button>
       <ToastContainer
      position="top-right"
      autoClose={3000}
      theme="colored"
    />
      </Form>

    </div>
  )
}

export default AddProducts