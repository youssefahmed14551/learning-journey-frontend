import React, { useState, useEffect } from "react";
import TeacherQuizCard from './TeacherQuizCard';
import '../../style/ShowQuizTeacher.css';
import api from "../../services/api.js";

const ShowTeacherQuiz = () => {
  const [quizzes, setQuizzes] = useState({
    loading: true,
    results: [],
    err: null,
  });

  const loadQuizzes = () => {
    setQuizzes({ ...quizzes, loading: true });
    api.getQuizes()
      .then(resp => {
        setQuizzes({ ...quizzes, results: resp.data.quiz, loading: false });
      })
      .catch(err => {
        setQuizzes({
          ...quizzes,
          loading: false,
          err: err.message || "Failed to load quizzes",
        });
      });
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  const handleLessonDelete = () => {
    loadQuizzes();
  };

  return (
    <div className='bodyTeacherQuiz p-3'>
      {/* Loading Spinner */}
      {quizzes.loading && (
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      )}

      {!quizzes.loading && (
        <div className='row-auto'>

          {/* No Quizzes Alert */}
          {quizzes.results.length === 0 && (
            <>
              <div className="flex items-center justify-center mb-5">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
              </div>
              <div className="bg-red-100 text-red-800 text-center px-4 py-3 rounded mb-4 text-xl font-semibold">
                No Quizzes Now, Come Back Later!
              </div>
            </>
          )}

          {/* Error Alert */}
          {quizzes.err && (
            <div className="bg-red-100 text-red-800 text-center px-4 py-3 rounded mb-4 text-xl font-semibold">
              {quizzes.err}
            </div>
          )}

          {/* Quiz Cards */}
          <div className="gridContainer grid grid-cols-6 gap-4">
            {quizzes.results.map((quiz) => (
              <TeacherQuizCard
                key={quiz._id}
                _id={quiz._id}
                lessonName={quiz.lessonName}
                onDelete={handleLessonDelete}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowTeacherQuiz;
