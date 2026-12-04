import React, { useState } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import "./login.css";
import BackgroundImage from "../../assets/images/background_image.jpg";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const loginApi = "https://fakeapi.platzi.com/en/rest/auth/login";
  const [error, seterror] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState({
    email: "",
    password: ""
  })
  const getInput = (i) => {
    // console.log(i.target.value);
    setInput({ ...input, [i.target.name]: i.target.value })
    seterror("");

  }
  const NavigateHome = () => {
    navigate("/Home");

  }
  //const [show, setShow] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    seterror("");

    if(input.email ==="shaniya@demo.dev" && input.password === "demo@2026"){
      localStorage.setItem("loggedIn", "true");
      setLoading(false);
      NavigateHome();
    }
    else{
      seterror("invalid input, try again");
      setLoading(false);
    }
  };

    

   
    //console.log(input)
    //  axios.post(loginApi,input).then((values)=>console.log(values)).catch((err)=>console.log(err.response.data));
    
      // const res = axios.post("https://api.escuelajs.co/api/v1/auth/login",
      //    {
      //   email: input.email,
      //   password: input.password,
      // })
      // .then((value) =>{ NavigateHome();
      
      // })
      // .catch((err) => {seterror("Invalid input, try Again");
      //     setLoading(false);
      //   });

      //console.log(res.data);
    
      
    
   
  


    // await delay(500);
    // console.log(`Username :${inputUsername}, Password :${inputPassword}`);
    // if (inputUsername !== "admin" || inputPassword !== "admin") {
    //   setShow(true);
    // }

  

  return (
    <div
      className="sign-in__wrapper"
      style={{ backgroundImage: `url(${BackgroundImage})` }}
    >
      {/* Overlay */}
      <div className="sign-in__backdrop"></div>
      {/* Form */}
      <Form className="shadow p-4 bg-white rounded" onSubmit={handleSubmit}>
        {/* Header */}
        <div className="h4 mb-2 text-center">Sign In</div>
        {error && (
          <Alert variant="danger">
            {error}
          </Alert>
        )}

        <Form.Group className="mb-2" controlId="username">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="text"
            name="email"
            placeholder="Email Id"
            onChange={getInput}
            required
          />
        </Form.Group>
        <Form.Group className="mb-2" controlId="password">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            name="password"
            placeholder="Password"
            onChange={getInput}
            required
          />
        </Form.Group>
        

        <Button className="w-100" variant="primary" type="submit"> {loading ? (
    <>
      <Spinner
        animation="border"
        size="sm"
        className="me-2"
      />
      Logging in...
    </>
  ) : (
    "Log In"
  )}
          
        </Button>
      </Form>
      {/* Footer */}
      <div className="w-100 mb-2 position-absolute bottom-0 start-50 translate-middle-x text-white text-center">
        Made by Shaniya N V | &copy;2026
      </div>
    </div>
  );
};

export default Login;
