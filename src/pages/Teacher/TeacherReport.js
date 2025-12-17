import React, { useState, useEffect } from "react";
import '../../style/Reports.css'
import api from "../../services/api";

const TeacherReport = () => {
  const [report, setReport] = useState({
    loading: true,
    results: [],
    err: null
  });

  const getReport = () => {
    setReport({ ...report, loading: true });

    api.getTeacherReport()
      .then(resp => {
        console.log(resp.data);
        setReport({ results: resp.data, loading: false, err: null });
      })
      .catch(err => {
        setReport({ ...report, err: err.message, loading: false });
      });
  };

  useEffect(() => {
    getReport();
  }, []);

  return (
    <div className="reports min-h-screen">
      <div className="header d-flex justify-content-between mb-6">
        <h3 className="reportsTitle text-5xl font-semibold text-white my-2 mx-auto">
          Students Reports
        </h3>
      </div>

      <form className="max-w-md mx-auto mb-2">
        <div className="relative">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" fill="none" viewBox="0 0 20 20">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
            </svg>
          </div>
          <input type="search" id="default-search" className="block w-full p-4 ps-10 text-base text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-900 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-medium" placeholder="Search..." required />
          <button type="submit" className="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Search</button>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th className="font-bold text-xl text-white">Student Email</th>
              <th className="font-bold text-xl text-white">Lesson</th>
              <th className="font-bold text-xl text-white">Score</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(report.results) && report.results.map((row, idx) => (
              <tr key={idx}>
                <td className="text-base">{row.email}</td>
                <td className="text-base">{row.lessonName}</td>
                <td className="text-base">{row.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {report.loading && <p className="text-white text-center mt-4">Loading...</p>}
      {report.err && <p className="text-red-500 text-center mt-4">{report.err}</p>}
    </div>
  );
};

export default TeacherReport;
