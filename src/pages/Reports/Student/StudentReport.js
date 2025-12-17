import React, { useState, useEffect } from "react";
import api from "../../../services/api.js";
import { getAuthUser } from "../../../helper/Storage.js";
import "../../../style/Reports.css";

const StudentReport = () => {
  const Auth = getAuthUser();
  const [student, setStudent] = useState(null);

 useEffect(() => {
  const fetchStudent = async () => {
    try {
      const res = await api.getUserAccount();
      setStudent(res.data); 
    } catch (err) {
      console.error("Error loading student data:", err.message);
    }
  };

  fetchStudent();
}, []);



  const [report, setReport] = useState({
    loading: true,
    results: [],
    err: null,
  });

  const getReport = () => {
    setReport({ ...report, loading: true });

    api.getStudentReports(Auth.id)
      .then((resp) => {
        setReport({
          ...report,
          results: resp.data,
          loading: false,
        });
      })
      .catch((err) => {
        setReport({ ...report, err: err.message, loading: false });
      });
  };

  useEffect(() => {
    getReport();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="reports min-h-screen">
      <div className="header d-flex justify-content-between mb-6">
        <h3 className="reportsTitle text-5xl font-semibold text-white my-2 mx-auto">Your Grades</h3>
      </div>

      <form className="max-w-md mx-auto mb-2">
        <div className="relative">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" fill="none" viewBox="0 0 20 20">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
            </svg>
          </div>
          <input
            type="search"
            id="default-search"
            className="block w-full p-4 ps-10 text-base text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-900 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-medium"
            placeholder="Search Quizzes..."
            required
          />
          <button
            type="submit"
            className="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Search
          </button>
        </div>
      </form>

      {report.loading ? (
        <p className="text-center text-white">Loading...</p>
      ) : report.err ? (
        <p className="text-center text-red-500">{report.err}</p>
      ) : (
        <>
       <div className="informationStudent text-center my-4">
      <h5 className="text-xl font-semibold text-white">Full Name:</h5>
      <p className="text-lg font-bold text-white">
        {student ? `${student.firstName} ${student.lastName}` : "Loading..."}
      </p>

      <h5 className="text-xl font-semibold text-white mt-2">ID:</h5>
      <p className="text-lg font-bold text-white">{Auth.id}</p>
    </div>


          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th className="font-bold text-2xl text-white">Lesson</th>
                  <th className="font-bold text-2xl text-white">Grade</th>
                </tr>
              </thead>
              <tbody>
                {report.results.length > 0 ? (
                  report.results.map((item, index) => (
                    <tr key={index}>
                      <td className="text-lg text-white">{item.lesson}</td>
                      <td className="text-white">{item.lessonScore}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="2" className="text-center text-white">No grades available.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default StudentReport;
