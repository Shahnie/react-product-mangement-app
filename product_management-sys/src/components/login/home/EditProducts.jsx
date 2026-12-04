import Button from 'react-bootstrap/Button';
import React, { useContext } from 'react'
import { Form } from 'react-bootstrap'
import { productContext } from '../../../App'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const EditProducts = () => {
  const { product, setproduct, editProduct, seteditProduct } = useContext(productContext);
  const navigate = useNavigate();
  console.log(editProduct);

  const saveEdit = (e) => {
    e.preventDefault();
    const form = e.target;

    const updatedProduct = {
      ...editProduct,
      brand: form.brand.value,
      category: form.category.value,
      title: form.title.value,
      description: form.description.value,
      stock: form.stock.value,
      price: form.price.value,
      rating: form.rating.value
    };
    setproduct(
      product.map((item) =>
        item.id === editProduct.id ? updatedProduct : item
      )
    );


    seteditProduct(updatedProduct)
    console.log(updatedProduct);
    toast.success(updatedProduct.title+" Edited successfully!", {
      position: "top-right",
      autoClose: 3000,
      theme: "colored",
    });
    setTimeout(() => {
      navigate("/Home");
    }, 5500);



  }




  return (
    <div><h1 className='text-center mt-4'>Edit Products</h1>


      <Form className='w-50 m-auto' onSubmit={saveEdit} >
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Brand</Form.Label>
          <Form.Control type="text" placeholder=" Brand" defaultValue={editProduct?.brand} name="brand" />
          <Form.Label>Category</Form.Label>
          <Form.Control type="text" placeholder=" Category" defaultValue={editProduct?.category} name="category" />
          <Form.Label>Title</Form.Label>
          <Form.Control type="text" placeholder=" Title" defaultValue={editProduct?.title} name="title" />
          <Form.Label>Description</Form.Label>
          <Form.Control type="text" placeholder="Describe the product" defaultValue={editProduct?.description} name="description" />
          <Form.Label>Stock</Form.Label>
          <Form.Control type="text" placeholder=" Available number of stock" defaultValue={editProduct?.stock} name="stock" />
          <Form.Label>Price</Form.Label>
          <Form.Control type="text" placeholder=" price" defaultValue={editProduct?.price} name="price" />
          <Form.Label>Rating</Form.Label>
          <Form.Control type="text" placeholder=" Rating" defaultValue={editProduct?.rating} name="rating" />


        </Form.Group>

        <Button variant="primary" type="submit" >
          Save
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

export default EditProducts