import React, { useEffect, useState } from 'react';
import '../../style/TeacherDashboard.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getAuthUser } from '../../helper/Storage';
import api from '../../services/api';

const TeacherDashboard = () => {
  const Navigate = useNavigate();
  const Auth = getAuthUser();

  const [teachers, setTeachers] = useState({
    loading: true,
    results: [],
    err: null,
    reload: 0
  });

  const fetchAllTeachers = () => {
    api.getAllTeachers()
      .then((res) => {
        setTeachers({
          ...teachers,
          results: res.users,
          loading: false,
          err: null
        });
      })
      .catch((err) => {
        setTeachers({
          ...teachers,
          loading: false,
          err: err.message
        });
      });
  };

  useEffect(() => {
    fetchAllTeachers();
    // eslint-disable-next-line
  }, [teachers.reload]);

  const deleteUser = (id) => {
    api.deleteUser(id)
      .then(() => {
        setTeachers(prev => ({ ...prev, reload: prev.reload + 1 }));
      })
      .catch(() => {
        setTeachers(prev => ({
          ...prev,
          loading: false,
          err: "Something went wrong, please try again later!"
        }));
      });
  };

  const searchAccount = (keyword) => {
    if (!keyword.trim()) {
      fetchAllTeachers();
      return;
    }

    axios.get(`${process.env.REACT_APP_API_URL}/user/searchAccount`, {
      headers: {
        Authorization: `Bearer ${Auth.token}`,
      },
      params: {
        keyword,
        role: "teacher"
      }
    })
      .then((res) => {
        const searchResults = res.data.data.user;
        setTeachers(prev => ({
          ...prev,
          results: searchResults,
          loading: false
        }));
      })
      .catch(() => {
        setTeachers(prev => ({
          ...prev,
          loading: false,
          err: "Something went wrong, please try again later!"
        }));
      });
  };

  const handleSearchChange = (e) => {
    searchAccount(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault(); // يمنع الفورم من عمل ريفريش
  };

  return (
    <div className="teacherDash min-h-screen bg-white p-6">
      <div className="header flex justify-between mb-2 mt-1">
        <h4 className="text-center text-4xl font-bold">Manage Teachers</h4>
      </div>

      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-lg">
          <form className="mt-5 sm:flex sm:items-center" onSubmit={handleSearchSubmit}>
            <input
              className="inline w-full rounded-md border border-gray-600 bg-white py-2 pl-3 pr-3 leading-5 placeholder-gray-500 focus:border-[#0d3156] focus:text-black focus:outline-none focus:ring-1 focus:ring-[#0d3156] sm:text-sm"
              placeholder="Search by name, email or phone"
              type="search"
              name="search"
              onChange={handleSearchChange}
              autoFocus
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
              {
                teachers.results && teachers.results.map((teacher) => (
                  <tr key={teacher._id}>
                    <td className="text-left py-3 px-4 text-lg">{teacher.firstName} {teacher.lastName}</td>
                    <td className="text-left py-3 px-4 text-lg">{teacher.phone}</td>
                    <td className="w-1/5 text-left py-3 px-4 text-lg">{teacher.email}</td>
                    <td className="text-center">
                      <button
                        type="button"
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 me-2 my-1"
                        onClick={() => Navigate("/" + teacher._id)}
                      >
                        Update
                      </button>
                      <button
                        type="button"
                        className="text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-4 py-2 me-2 mb-1"
                        onClick={() => deleteUser(teacher._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              }
              {
                teachers.results.length === 0 && (
                  <tr>
                    <td colSpan="4" className='p-3 text-center text-black text-lg font-bold'>There is no data to show.</td>
                  </tr>
                )
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;
