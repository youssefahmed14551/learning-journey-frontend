import React from "react";
import '../../style/CardStudent.css';
import studytime from '../../assets/study-time.png';
import axios from "axios";
import { getAuthUser } from "../../helper/Storage.js";
import { saveAs } from 'file-saver';

const LessonCardStudent = (props) => {
  const Auth = getAuthUser();

  const retrievePDF = (pdfFile) => {
    axios.get(`${process.env.REACT_APP_API_URL}/uploads/` + pdfFile, {
      responseType: "arraybuffer",
      headers: {
        Authorization: `Bearer ${Auth.token}`,
        'Content-Disposition': `inline; filename=${pdfFile}`
      }
    })
      .then((resp) => {
        const pdfBlob = new Blob([resp.data], { type: 'application/pdf' });
        const pdfUrl = URL.createObjectURL(pdfBlob);
        window.open(pdfUrl, '_blank');
        saveAs(pdfBlob, pdfFile);
      });
  };

  const downloadSummary = () => {
    if (!props.summaryId) {
      alert("The summary is still being generated. Please check back later.");
      return;
    }

    axios.get(`${process.env.REACT_APP_API_URL}/summary/download/${props.summaryId}`, {
      responseType: "arraybuffer",
      headers: {
        Authorization: `Bearer ${Auth.token}`,
        'Content-Disposition': `inline; filename=Summary_${props.name}.pdf`
      }
    })
      .then((resp) => {
        const pdfBlob = new Blob([resp.data], { type: 'application/pdf' });
        const pdfUrl = URL.createObjectURL(pdfBlob);
        window.open(pdfUrl, '_blank');
        saveAs(pdfBlob, `Summary_${props.name}.pdf`);
      })
      .catch(() => {
        alert("Failed to download the summary. Please try again later.");
      });
  };

  return (
    <div className="card-lesson">
      <div className="lessonCard py-2">
        <div className="mainCardLesson mx-1 p-4 bg-white border border-gray-200 rounded-lg shadow dark:bg-zinc-400 dark:border-gray-700">
          <img src={studytime} height={50} alt="" />
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {props.name}
          </h5>

          <button
            type="button"
            className="text-white bg-blue-800 hover:bg-blue-900 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-base px-3.5 py-2 me-1 mb-2 dark:bg-blue-700 dark:hover:bg-blue-800 focus:outline-none dark:focus:ring-blue-800"
            onClick={() => retrievePDF(props.pdfFile)}
          >
            Show Lesson
          </button>

          <button
            type="button"
            className="summarizationbtn inline-flex items-center focus:outline-none text-center text-white bg-green-600 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-base px-3 py-2 me-1 mb-2 dark:bg-green-600 dark:hover:bg-green-800 dark:focus:ring-green-800"
            onClick={downloadSummary}
          >
            Summarize
            <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonCardStudent;
