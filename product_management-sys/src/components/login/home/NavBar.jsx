import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { useState } from 'react';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
function NavBar() {
  const { search, setSearch, setSubmitSearch } = useContext(productContext);
  const navigate = useNavigate();

  const getSearchData = (e) => {
    const value = e.target.value;

    setSearch(value);
     // If input becomes empty, reset the search
  if (value.trim() === "") {
    setSubmitSearch("");
  }
  }
  const handleSearch = (e) => {
    e.preventDefault();
    setSubmitSearch(search.trim());
    console.log("Searchdata:", search);
  }
  const handleLogout = () => {
  localStorage.removeItem("loggedIn");
  navigate("/", { replace: true });
};

  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home"><MdOutlineProductionQuantityLimits />Product management App</Navbar.Brand>
          {/* <Nav className="me-auto">
            <Nav.Link href="#Home">Home</Nav.Link>
          </Nav> */}
          <Form className="d-flex" onSubmit={handleSearch} >
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              value={search}
              onChange={getSearchData}
            />
            <Button variant="outline-success" type="submit">Search</Button>
          </Form>
          <Button variant="outline-danger" onClick={handleLogout}>
  Logout
</Button>
        </Container>
      </Navbar>


    </>
  );
}
import { productContext } from '../../../App';

export default NavBar;