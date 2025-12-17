import React, { useState, useEffect } from 'react';
import { getAuthUser } from '../../helper/Storage';
import { useParams } from 'react-router-dom';
import axios from 'axios';

import '../../style/ModelAnswer.css';

const ModelAnswer = () => {
  const Auth = getAuthUser();
  let { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [modelAnswers, setModelAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [alreadyAnswered, setAlreadyAnswered] = useState(false);
  const userRole = Auth.role;


  useEffect(() => {
    const fetchData = async () => {
      try {
        const quizResponse = await axios.get(`http://localhost:4000/quizes/${id}`, {
          headers: { Authorization: `Bearer ${Auth.token}` }
        });

        setQuestions(quizResponse.data.data.quiz.questions);
        setAlreadyAnswered(quizResponse.data.data.alreadyAnswered);

        const modelAnswersResponse = await axios.get(`http://localhost:4000/modelAnswer/${id}`, {
          headers: { Authorization: `Bearer ${Auth.token}` }
        });

        setModelAnswers(modelAnswersResponse.data.data.modelAnswers || []);
        setLoading(false);
      } catch (error) {
        if (error.response && error.response.data) {
          setError(error.response.data.msg || "An unknown error occurred");
        } else {
          setError(error.message);
        }
        setLoading(false);
      }
    };

    fetchData();
  }, [id, Auth.token]);


  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <div className="modelAnswer min-h-screen p-2">
      <div className="pageTitle text-white flex justify-content-between mb-6">
        <h2 className="font-bold text-5xl my-4 mx-auto">Your questions' answers</h2>
      </div>

      {error && (
        <div className="text-red-500 text-center mb-4">{error}</div>
      )}

      {alreadyAnswered && (
        <div className="text-yellow-600 text-center mb-6 font-semibold">
          You have already taken this test.
        </div>
      )}

      <div>
        <ul className="unorderedListModel w-5/12 mx-auto my-16" id='listOfModelAnswer'>
          {questions.map((question, index) => (
            <li key={question._id} className='text-black list-none w-full mb-2.5 bg-[#fff] rounded-md p-2.5'>
              <label htmlFor={`question${index}`} className="p-2.5 flex items-center text-left justify-between text-2xl font-semibold cursor-pointer text-red-700">
                {question.questionText}
                <span className="rotate-90 text-xl text-[#333] hover:text-red-700 text-right">+</span>
              </label>
              <input type='checkbox' name={`question${index}`} id={`question${index}`} className='hidden' />
              <div className='content'>
                <p className="text-left text-lg font-semibold">
                  {alreadyAnswered || userRole !== 'STUDENT'
                    ? question.correctAnswer
                    : "You should take the quiz first to see the answers"}
                </p>
              </div>
            </li>
          ))}

        </ul>

      </div>
    </div>
  );
};

export default ModelAnswer;
