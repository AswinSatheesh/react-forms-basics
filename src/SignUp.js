import React, { useState } from "react";
import "./signup.css";

export default function SignUp() {
  //   const isInteriviewCleared = true;
  //   let button;

  //   if (isInteriviewCleared) {
  //     button = <button>Congrats Bro</button>;
  //   } else {
  //     button = <button>Try Again</button>;
  //   }
  const isNewUser = true;
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Submited input values : ", formData);
  };
  return (
    <>
      {isNewUser ? (
        <div className="sign-up-card">
          {/* {button} */}
          <h1>Registration Form </h1>
          <form onSubmit={handleSubmit}>
            <label htmlFor="">First Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              name="firstname"
              value={formData.firstname}
              onChange={(event) => handleInputChange(event)}
            ></input>
            <label htmlFor="">Last Name</label>
            <input
              type="text"
              placeholder="Last Name"
              name="lastname"
              value={formData.lastname}
              onChange={(event) => handleInputChange(event)}
            ></input>
            <label htmlFor="">Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              name="email"
              value={formData.email}
              onChange={(event) => handleInputChange(event)}
            ></input>
            <label htmlFor="">Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              name="password"
              value={formData.password}
              onChange={(event) => handleInputChange(event)}
            ></input>

            <button type="submit">Sign Up</button>
          </form>
        </div>
      ) : (
        <h1>Already Registred User</h1>
      )}
    </>
  );
}
