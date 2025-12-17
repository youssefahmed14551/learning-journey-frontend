


import React, { useEffect, useState } from 'react';
import '../../style/TeacherDashboard.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getAuthUser } from '../../helper/Storage';
import api from '../../services/api';

const ParentDashboard = () => {
  const Navigate = useNavigate();
  const Auth = getAuthUser();

  const [parents, setParents] = useState({
    loading: true,
    results: [],
    err: null,
    // reload: 0
  });

  const fetchAllParents = () => {
    api.getAllParents()
      .then((res) => {
        setParents({
          ...parents,
          results: res.users,
          loading: false,
          err: null
        });
      })
      .catch((err) => {
        setParents({
          ...parents,
          loading: false,
          err: err.message
        });
      });
  };

  useEffect(() => {
    fetchAllParents();
  }, [parents.reload]);

  const deleteUser = (id) => {
       api.deleteUser(id)
      .then((res) => {
        setParents({ ...parents, reload: parents.reload + 1 });
      })
      .catch((err) => {
        setParents({ ...parents, loading: false, err: "something went wrong, please try again later!" });
      });
  };

  const searchAccount = (keyword) => {
  if (!keyword.trim()) {
    fetchAllParents();
    return;
  }

  axios.get(`${process.env.REACT_APP_API_URL}/user/searchAccount`, {
    headers: {
      Authorization: `Bearer ${Auth.token}`,
    },
    params: {
      keyword: keyword, // بدل email
      role: "parent"
    },
  })
    .then((res) => {
      const searchResults = res.data.data.user;
      if (searchResults.length === 0) {
        setParents({ ...parents, results: [], loading: false });
      } else {
        setParents({ ...parents, results: searchResults, loading: false });
      }
    })
    .catch((err) => {
      setParents({
        ...parents,
        loading: false,
        err: "something went wrong, please try again later!"
      });
    });
};


  const handleSearchChange = (e) => {
    searchAccount(e.target.value);
  };
  

  return (
    <div className="teacherDash min-h-screen bg-white p-6">
      <div className="header flex justify-between mb-2 mt-1">
        <h4 className="text-center text-4xl font-bold">Manage Parents</h4>
      </div>

      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-lg">
          <form
            className="mt-5 sm:flex sm:items-center">
            <input
              id="search"
              name="search"
              className="inline w-full rounded-md border border-gray-600 bg-white py-2 pl-3 pr-3 leading-5 placeholder-gray-500 focus:border-[#0d3156] focus:placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#0d3156] sm:text-sm"
              placeholder="Keyword"
              type="search"
              autoFocus=""
              onChange={handleSearchChange}
            />
            <button
              type="submit"
              className="mt-3 inline-flex w-full items-center justify-center rounded-md border border-transparent bg-[#0d3156] px-4 py-2 font-medium text-white shadow-sm hover:bg-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="py-8 w-full">
        <div className="shadow drop-shadow-lg overflow-x-auto rounded border-b border-gray-200">
          <table className="min-w-full">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="text-left py-3 px-4 uppercase font-semibold text-base">Full Name</th>
                <th className="text-left py-3 px-4 uppercase font-semibold text-base">Phone</th>
                <th className="w-1/5 text-left py-3 px-4 uppercase font-semibold text-base">Email</th>
                <th className="text-center py-3 px-4 uppercase font-semibold text-base">Action</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {parents.loading ? (
                <tr>
                  <td colSpan="4" className="p-3 text-center text-black text-lg font-bold">Loading...</td>
                </tr>
              ) : (
                parents.results.map((parent) => (
                  <tr key={parent._id}>
                    <td className="text-left py-3 px-4 text-lg">{parent.firstName} {parent.lastName}</td>
                    <td className="text-left py-3 px-4 text-lg">{parent.phone}</td>
                    <td className="w-1/5 text-left py-3 px-4 text-lg">{parent.email}</td>
                    <td className="text-center">
                      <button
                        type="button"
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 me-1 my-1 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
                        onClick={() => Navigate("/" + parent._id)}
                      >
                        Update
                      </button>
                      {/* <button
                        type="button"
                        className="focus:outline-none text-white bg-orange-700 hover:bg-orange-800 focus:ring-4 focus:ring-orange-300 font-medium rounded-lg text-sm px-3 py-2 me-1 mb-1 dark:bg-orange-600 dark:hover:bg-orange-700 dark:focus:ring-orange-900"
                        onClick={() => Navigate("/parent/" + parent._id)}
                      >
                        Add child
                      </button> */}
                      <button
                        type="button"
                        onClick={() => deleteUser(parent._id)}
                        className="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-4 py-2 mb-1 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}

          {
                parents.results.length === 0 && (
                  <tr>
                     <td colspan="4" className='p-3 text-center text-black text-lg font-bold'>There is no data to show.</td>
                  </tr>
                )
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;
