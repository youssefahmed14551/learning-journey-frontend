import React, { useState } from "react";
import child from "../../assets/child.jpg";
import "../../style/Register.css";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const Register = () => {
  const Navigate = useNavigate();
  const [register, setRegister] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    role: "",
    parentId: "",
    loading: false,
    err: null,
    status: "",
  });

 const RegisterFun = (e) => {
  e.preventDefault();
  setRegister({ ...register, loading: true, err: null, status: "" }); 

  api
    .registerRequest({
      firstName: register.firstName,
      lastName: register.lastName,
      email: register.email,
      password: register.password,
      phone: register.phone,
      role: register.role,
      parentId: register.parentId, 
    })
    .then((resp) => {
      setRegister({
        ...register,
        loading: false,
        status: "Success",
        err: null, 
      });
    })
    .catch((errors) => {
      setRegister({
        ...register,
        loading: false,
        err: errors.response?.data?.error?.message || "Registration failed",
        status: "", 
      });
    });
};


  return (
    <div className="h-full registerContainer">
      <div className="wave"></div>
      <div className="wave"></div>
      <div className="wave"></div>

      <div className="mx-auto">
        <div className="flex justify-center px-6 py-12">
          <div className="w-full xl:w-3/5 lg:w-11/12 flex">
            <div className="w-full lg:w-7/12 bg-white dark:bg-gray-700 p-5 rounded-l-lg">
              <h3 className="py-4 text-4xl font-bold text-center text-gray-800 dark:text-white">
                Create an Account!
              </h3>

              {register.err && (
                <div className="p-3 mb-4 text-lg font-semibold text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                  <p className="text-red-500">{register.err}</p>
                </div>
              )}

              {register.status === "Success" && (
                <div className="p-3 mb-4 text-lg font-semibold text-green-800 rounded-lg bg-green-50 dark:bg-gray-800 dark:text-green-400" role="alert">
                  <p className="text-green-500">Registered Successfully</p>
                </div>
              )}

              <form onSubmit={RegisterFun} className="px-8 pt-6 pb-8 mb-4 bg-white dark:bg-gray-800 rounded">
                <div className="mb-3 md:flex md:justify-between">
                  <div className="mb-4 md:mr-2 md:mb-0">
                    <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-white text-start">
                      First Name
                    </label>
                    <input className="w-full px-3 py-2 text-sm leading-tight text-gray-700 dark:text-white font-semibold border rounded shadow appearance-none focus:outline-none focus:shadow-outline" id="firstName" type="text" placeholder="First Name" required value={register.firstName} onChange={(e) => setRegister({ ...register, firstName: e.target.value })} />
                  </div>
                  <div className="md:ml-2">
                    <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-white text-start">
                      Last Name
                    </label>
                    <input className="w-full px-3 py-2 text-sm leading-tight text-gray-700 dark:text-white font-semibold border rounded shadow appearance-none focus:outline-none focus:shadow-outline" id="lastName" type="text" placeholder="Last Name" required value={register.lastName} onChange={(e) => setRegister({ ...register, lastName: e.target.value })} />
                  </div>
                </div>

                <div className="mb-2">
                  <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-white text-start">
                    Email
                  </label>
                  <input className="w-full px-3 py-2 mb-3 text-sm leading-tight text-gray-700 dark:text-white font-semibold border rounded shadow appearance-none focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="Email" required value={register.email} onChange={(e) => setRegister({ ...register, email: e.target.value })} />
                </div>

                <div className="mb-3">
                  <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-white text-start">
                    Phone Number
                  </label>
                  <input className="w-full px-3 py-2 mb-3 text-sm leading-tight text-gray-700 dark:text-white font-semibold border rounded shadow appearance-none focus:outline-none focus:shadow-outline" id="phoneNumber" type="text" placeholder="Phone Number" required value={register.phone} onChange={(e) => setRegister({ ...register, phone: e.target.value })} />
                </div>

                <div className="flex mb-4">
                  <h3 className="mb-1 float-left font-semibold text-gray-900 dark:text-white">Role:</h3>
                  <ul className="float-right items-center w-9/12 mx-auto text-sm font-medium text-gray-900 bg-transparent border border-gray-200 rounded-lg sm:flex dark:bg-transparent dark:border-gray-600 dark:text-white">
                    {['STUDENT', 'PARENT', 'TEACHER'].map((role) => (
                      <li key={role} className="w-full border-b border-gray-200 sm:border-b-0 sm:border-r dark:border-gray-600">
                        <div className="flex items-center ps-3">
                          <input id={role} type="radio" value={role} name="role" onChange={(e) => setRegister({ ...register, role: e.target.value })} className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                          <label htmlFor={role} className="ml-2 py-2 text-base font-medium text-gray-900 dark:text-gray-300">{role.charAt(0) + role.slice(1).toLowerCase()}</label>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {register.role === "STUDENT" && (
                  <div className="mb-3">
                    <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-white text-start">
                      Parent ID
                    </label>
                    <input className="w-full px-3 py-2 text-sm leading-tight text-gray-700 dark:text-white font-semibold border rounded shadow appearance-none focus:outline-none focus:shadow-outline" type="text" placeholder="Enter Parent ID" required value={register.parentId || ""} onChange={(e) => setRegister({ ...register, parentId: e.target.value })} />
                  </div>
                )}

                <div className="mb-3">
                  <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-white text-start">
                    Password
                  </label>
                  <input className="w-full px-3 py-2 mb-2 text-sm leading-tight text-gray-700 dark:text-white font-semibold border rounded shadow appearance-none focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="New Password" required value={register.password} onChange={(e) => setRegister({ ...register, password: e.target.value })} />
                </div>

                <div className="mb-2 text-center">
                  <button className="w-full px-4 py-2 font-bold text-white bg-blue-500 rounded-full hover:bg-blue-700 dark:bg-blue-700 dark:text-white dark:hover:bg-blue-900 focus:outline-none focus:shadow-outline" type="submit" disabled={register.loading === true}>
                    Register Account
                  </button>
                </div>
              </form>
            </div>
            <div className="w-full h-auto bg-gray-400 dark:bg-gray-800 hidden lg:block lg:w-2/5 bg-cover rounded-r-lg bg-center" style={{ backgroundImage: `url(${child})` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
