import React, { useState, useEffect } from "react";
import { getAuthUser } from '../../../helper/Storage';
import '../../../style/Reports.css';
import api from "../../../services/api";

const ParentReport = () => {
  const Auth = getAuthUser();
  const [report, setReport] = useState({
    loading: true,
    results: [],
    err: null
  });

  const getReport = () => {
    setReport(prevReport => ({ ...prevReport, loading: true }));
    api.getParentReport(Auth.id)
      .then(resp => {
        setReport(prevReport => ({ ...prevReport, results: resp.data, loading: false }));
      })
      .catch(err => {
        setReport(prevReport => ({ ...prevReport, err: err.message, loading: false }));
      });
  }


  useEffect(() => {
    getReport();
  }, []);

  return (
    <div className="reports min-h-screen">
      <div className="header d-flex justify-content-between mb-6">
        <h3 className="reportsTitle text-5xl font-semibold text-white my-2 mx-auto">
          Your Children's Grades
        </h3>
      </div>

      {report.results.map((reportItem, index) => (
        <div key={index} className='mb-10'>
          <div className="informationStudent">
            <div className="mx-auto">
              <h5 className='inline-block text-xl font-semibold text-white my-2'>Full Name:</h5>
              <p className='fullName inline-block text-lg font-bold text-white my-2 ml-2'>{reportItem.studentEmail}</p>
            </div>
            <div className="sutudentID mx-auto">
              <h5 className='inline-block text-xl font-semibold text-white mb-3'>ID:</h5>
              <p className='inline-block text-lg font-bold text-white mb-2 ml-2'>{reportItem.studentId}</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="table table-zebra mb-2">
              <thead>
                <tr>
                  <th className="font-bold text-2xl text-white">Quizzes</th>
                  <th className="font-bold text-2xl text-white">Grade</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(reportItem.quizGrades) && reportItem.quizGrades.map((quizGrade, index) => (
                  <tr key={index}>
                    <td className="text-base">{quizGrade.lessonName}</td>
                    <td className="text-base">{quizGrade.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <hr className="w-3/5 h-1 mx-auto my-4 bg-gray-100 border-0 rounded md:my-10 dark:bg-gray-700" />
        </div>
      ))}
    </div>
  );
};

export default ParentReport;
