import React, { useState } from "react";
import "../../style/Login.css";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { setAuthUser } from "../../helper/Storage";
import api from "../../services/api";

const Login = () => {
  const navigate = useNavigate();
  const [login, setLogin] = useState({
    email: "",
    password: "",
    loading: false,
    err: null,
  });

  const LoginFun = (e) => {
    e.preventDefault();
    setLogin((prev) => ({ ...prev, loading: true }));

    api
      .loginRequest({
        email: login.email,
        password: login.password,
      })
      .then((resp) => {
        setLogin((prev) => ({ ...prev, loading: false, err: "" }));
        const token = resp.data.token;
        const decoded = jwtDecode(token);
        const user = { ...decoded, token };
        setAuthUser(user);

        if (user.role === "ADMIN") {
          navigate("/registration");
        } else {
          navigate("/home");
        }
      })
      .catch((errors) => {
        setLogin((prev) => ({ ...prev, loading: false, err: errors.message }));
      });
  };

  return (
    <div className="h-full loginContainer">
      <div className="mx-auto">
        <div className="flex justify-center px-6 py-12">
          <div className="w-full justify-center xl:w-3/5 lg:w-11/12 flex">
            <div className="w-full lg:w-7/12 bg-white dark:bg-white-700 p-5 rounded-lg">
              <h3 className="py-4 text-4xl font-bold text-center text-gray-800 mb-2">
                Sign In
              </h3>

              {login.err !== null && (
                <div
                  className="p-4 mb-4 text-lg font-semibold text-red-800 rounded-lg bg-red-50 dark:bg-white-800 dark:text-red-400"
                  role="alert"
                >
                  {login.err}
                </div>
              )}

              <form
                onSubmit={LoginFun}
                className="px-8 pt-6 pb-8 mb-4 bg-white dark:bg-white-800 rounded"
              >
                <div className="mb-4 md:flex md:justify-between"></div>
                <div className="mb-4">
                  <label
                    className="block mb-2 text-sm font-bold text-gray-700 text-start"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    className="w-full px-3 py-2 mb-3 text-sm leading-tight text-gray-700 dark:text-white font-semibold border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
                    id="email"
                    type="email"
                    placeholder="Email"
                    required
                    value={login.email}
                    onChange={(e) =>
                      setLogin((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                </div>
                <div className="mb-5">
                  <label
                    className="block mb-2 text-sm font-bold text-gray-700 text-start"
                    htmlFor="password"
                  >
                    Password
                  </label>

                  <input
                    className="w-full px-3 py-2 mb-3 text-sm leading-tight text-gray-700 dark:text-white font-semibold border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
                    id="password"
                    type="password"
                    placeholder="Enter Password"
                    required
                    value={login.password}
                    onChange={(e) =>
                      setLogin((prev) => ({ ...prev, password: e.target.value }))
                    }
                  />
                </div>
                <div className="mb-7 text-center">
                  <button
                    className="w-full px-4 py-2 font-bold text-white bg-blue-500 rounded-full hover:bg-blue-700 dark:bg-blue-700 dark:text-white dark:hover:bg-blue-900 focus:outline-none focus:shadow-outline hover:cursor-pointer"
                    type="submit"
                    disabled={login.loading === true}
                  >
                    {login.loading ? "Logging in..." : "Log In"}
                  </button>
                </div>
                <hr className="mb-6 border-t" />
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
