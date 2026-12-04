import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import { GrView } from "react-icons/gr";
import { CiEdit, CiTextAlignCenter } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import Modal from 'react-bootstrap/Modal';
import Rating from '@mui/material/Rating';
import { useNavigate } from 'react-router-dom';
import { productContext } from "../../../App";
import { useContext } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import NavBar from './NavBar';



const Home = () => {
  //const { product, setproduct } = useContext(productContext);
  const { product, setproduct, editProduct, seteditProduct,submitSearch } = useContext(productContext)
  const [productId, setproductId] = useState()
  const [modalshow, setmodalshow] = useState(false)
  // const [delmodal, setdelmodal] = useState(false)
  const [delmodal, setdelmodal] = useState(false)
  const navigate = useNavigate();


  const handleClose = () => {
    setmodalshow(false);
  }
  const handleClose2 = () => {
    setdelmodal(false);
  }
  //delete fn
  const confirmDelete = () => {
    setproduct((prevproduct) => {
      const TotalProducts = [...prevproduct]
      toast.success(productId.title + " Deleted successfully!", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });

      console.log(TotalProducts);
      console.log(productId);

      return TotalProducts.filter(item => item.id !== productId.id);


    });
    setTimeout(() => {
      setdelmodal(false)
    }, 3000);


  }
  const getId = (id) => {
    setproductId(id);
    setmodalshow(true)
  }
  //console.log(productId);

  const editId = (item) => {
    seteditProduct(item);
    navigate("/EditProducts")

  }
  // console.log(editProduct);

  const deleteId = (prd) => {
    setproductId(prd);
    setdelmodal(true)
  }

  //filter search
  const filteredProducts = product.filter((item) =>
    item.title?.toLowerCase().includes(submitSearch.toLowerCase())
  );


  //console.log(productId);



  const AddnewProducts = () => {
    navigate("/AddProducts")
  };

  return (


    <div>
      <NavBar />
      {/* view product */}
      <>
        <Modal
          show={modalshow}
          onHide={handleClose}
          animation={false}
          className='product-modal'
        >
          <Modal.Header style={{
            justifyContent: "center",
            display: "flex",
            alignItems: "center"
          }} >
            <Modal.Title>{productId?.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body >
            <img src={productId?.images?.[0]} style={{ width: "150px", height: "150px", justifyContent: "center" }} /><br></br>
            Brand:{productId?.brand}<br></br>
            Category:{productId?.category}<br></br>
            Description:{productId?.description}<br></br>
            Available Stock:{productId?.stock}<br></br>
            Price:{productId?.price}<br></br>
            Rating:<Rating name="half-rating" defaultValue={parseFloat(productId?.rating)} precision={0.5} readOnly /><br></br>
            Shipping Information:{productId?.shippingInformation}<br></br>
            Warranty Information:{productId?.warrantyInformation}<br></br>
            Return Policy:{productId?.returnPolicy}<br></br>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </>
      {/* delete product */}
      <>
        <Modal
          show={delmodal}
          onHide={handleClose2}
          animation={false}
          className='product-modal2'
        >
          <Modal.Header style={{
            justifyContent: "center",
            display: "flex",
            alignItems: "center"
          }} >
            <Modal.Title>{productId?.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body >
            Are you sure you want to delete this product?

          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={confirmDelete} >
              Delete
            </Button>
            <Button variant="secondary" onClick={handleClose2}>
              Close
            </Button>
            <ToastContainer
              position="top-right"
              autoClose={3000}
              theme="colored"
            />
          </Modal.Footer>
        </Modal>
      </>

      <Table striped bordered hover variant="dark">
        <thead>
          <tr>
            <th>Id</th>
            <th>Brand</th>
            <th>Category</th>
            <th>title</th>
            <th>Description</th>
            <th>Stock</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Action</th>

          </tr>
        </thead>


        <tbody>
          {filteredProducts.map((i) => {
            return (

              <tr key={i.id}>
                <td>{i.id}</td>
                <td>{i.brand}</td>
                <td>{i.category}</td>
                <td>{i.title}</td>
                <td>{i.description}</td>
                <td>{i.stock}</td>
                <td>{i.price}</td>
                <td>{<Rating name="half-rating" defaultValue={parseFloat(i.rating)} precision={0.5} readOnly />}</td>
                <td><GrView onClick={() => getId(i)} />
                  <CiEdit onClick={() => editId(i)} />
                  <MdDeleteOutline onClick={() => deleteId(i)} />
                </td>

              </tr>
            )
          })}

        </tbody>

      </Table>
      <div className="d-flex justify-content-end">
        <Button variant="dark" onClick={AddnewProducts} >
          Create New Product
        </Button>
      </div>

    </div>


  );
}

export default Home;