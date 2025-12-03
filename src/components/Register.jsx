import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { Contex } from "../index";
import { data, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Register = () => {
  const { isAuthenticated } = useContext(Contex);
  const navigateTo = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const handleRegister = async (data) => {
    data.phone = `+91${data.phone}`
    await axios.post("http://localhost:4000/api/v1/user/register", data, {
      withCredentials: true,
      headers: { "Content-Type": "application/json" }
    }).then((res) => {
      toast.success(res.data.message);
      navigateTo(`/otp-verification/${data.email}/${data.phone}`)
    }).catch((error) => {
      toast.error(error.response.data.message);
    })
  };
  return (
    <>
      <div>
        <form className="auth-form" onSubmit={handleSubmit((data) => handleRegister(data))}>
          <h2>Registration</h2>
          <input type="text" placeholder="Name" {...register("name")} />
          <input type="email" placeholder="Email"  {...register("email")} />
          <div>
            <span>+91</span>
            <input type="number" placeholder="Phone"  {...register("phone")} />
          </div>
          <input type="text" placeholder="password"  {...register("password")} />
          <div className="verification-method">
            <p>Select Verification Method</p>
            <div className="wrapper">
              <label>
                <input type="radio" name="verificationMethod" value={"email"} {...register("verificationMethod")} />Email
              </label>
              <label>
                <input type="radio" name="verificationMethod" value={"phone"} {...register("verificationMethod")} />Phone
              </label>
            </div>
          </div>
          <button type="submit">Register</button>
        </form>
      </div>
    </>
  )
};

export default Register;
