import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../../style/Questions.css';
import api from '../../services/api';
import { Alert } from '@mui/material';

const Questions = () => {
  const { id } = useParams();

  const [quiz, setQuiz] = useState({
    loading: true,
    data: null,
    err: null,
  });

  const [userAnswers, setUserAnswers] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ loading: false, message: null, err: null });
  const [alreadyAnswered, setAlreadyAnswered] = useState(false);

  const questionElementRef = useRef(null);
  const answerButtonsRef = useRef(null);
  const nextButtonRef = useRef(null);
  const quizzesButtonRef = useRef(null);

  useEffect(() => {
    setQuiz({ loading: true, data: null, err: null });

    api.getQuestions(id)
      .then(resp => {
        if (resp.data.alreadyAnswered === true) {
          setAlreadyAnswered(true);
          setQuiz({ loading: false, data: resp.data.quiz, err: null });
        } else {
          setAlreadyAnswered(false);
          setQuiz({ loading: false, data: resp.data.quiz, err: null });
        }
      })
      .catch(err => {
        if (err.response && err.response.status === 403) {
          setQuiz({ loading: false, data: null, err: "Sorry, you cannot access this quiz because you have not taken it yet." });
        } else {
          setQuiz({ loading: false, data: null, err: err.message || "An error occurred while loading the quiz." });
        }
      });
  }, [id]);

  useEffect(() => {
    if (!quiz.loading && quiz.data && !alreadyAnswered && !isQuizFinished) {
      showQuestion();
    }
  }, [quiz, currentQuestionIndex, isQuizFinished]);

  const showQuestion = () => {
    const question = quiz.data.questions[currentQuestionIndex];
    if (questionElementRef.current) {
      questionElementRef.current.innerText = `${currentQuestionIndex + 1}. ${question.questionText}`;
    }

    if (answerButtonsRef.current) {
      answerButtonsRef.current.innerHTML = "";

      question.options.forEach(option => {
        const button = document.createElement("button");
        button.className = "quizbtn";
        button.innerText = option.choiceText;
        button.onclick = () => handleAnswerSelection(option.choiceText);
        answerButtonsRef.current.appendChild(button);
      });
    }

    if (nextButtonRef.current) {
      nextButtonRef.current.style.display = "none";
    }
  };

  const handleAnswerSelection = (selectedAnswer) => {
    const question = quiz.data.questions[currentQuestionIndex];
    const isCorrect = question.correctAnswer === selectedAnswer;
    const questionId = question._id;

    const updatedAnswers = [...userAnswers];
    const existingIndex = updatedAnswers.findIndex(a => a.questionIndex === questionId);

    if (existingIndex !== -1) {
      updatedAnswers[existingIndex] = { questionIndex: questionId, answerText: selectedAnswer, isCorrect };
    } else {
      updatedAnswers.push({ questionIndex: questionId, answerText: selectedAnswer, isCorrect });
    }

    setUserAnswers(updatedAnswers);

    const buttons = Array.from(answerButtonsRef.current.children);
    buttons.forEach(btn => {
      btn.disabled = true;
      if (btn.textContent === question.correctAnswer) {
        btn.classList.add("correct");
      } else if (btn.textContent === selectedAnswer && selectedAnswer !== question.correctAnswer) {
        btn.classList.add("incorrect");
      }
    });

    nextButtonRef.current.style.display = "block";
  };

  const handleNext = () => {
    const currentQuestionId = quiz.data.questions[currentQuestionIndex]._id;
    const hasAnswer = userAnswers.some(a => a.questionIndex === currentQuestionId);
    if (!hasAnswer) {
      alert("Please select an answer before moving to the next question.");
      return;
    }

    if (currentQuestionIndex < quiz.data.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsQuizFinished(true);
    }
  };

  const getScore = () => {
    return userAnswers.filter(ans => ans.isCorrect).length;
  };

  useEffect(() => {
    if (isQuizFinished) {
      submitAnswers();
    }
  }, [isQuizFinished]);

  const submitAnswers = () => {
    setSubmitStatus({ loading: true, message: null, err: null });
    api.submitAnswers(id, { answers: userAnswers })
      .then(() => {
        setSubmitStatus({ loading: false, message: "Answers submitted successfully.", err: null });
      })
      .catch(() => {
        setSubmitStatus({ loading: false, message: null, err: "An error occurred while submitting answers." });
      });
  };

  if (quiz.loading) {
    return <div>Loading quiz...</div>;
  }

  if (quiz.err) {
    return (
      <div className="quizContainer">
        <Alert severity="error">{quiz.err}</Alert>
        <Link to="/quizzes"><button>Back to quizzes page</button></Link>
      </div>
    );
  }

  if (alreadyAnswered) {
    return (
      <div className='quizBody'>
        <div className="quizContainer">
          <Alert severity="info">
            You have already taken this quiz.
          </Alert>
          <Link to="/quizzes"><button>Back to quizzes page</button></Link>
        </div>
      </div>
    );
  }

  if (isQuizFinished) {
    const score = getScore();
    const total = quiz.data.questions.length;

    return (
      <div className='quizBody'>
        <div className="quizContainer">
          <h1>Quiz Result</h1>
          <p>You answered {score} out of {total} questions correctly.</p>
          <Link to="/quizzes"><button>Back to quizzes page</button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className='quizBody'>
      <>
        {quiz.err ? (
          <div className="quizContainer">
            <Alert>
              <span className='justify-center items-center mb-3' color="red">{quiz.err}</span>
            </Alert>
          </div>
        ) : (
          <div className="quizContainer">
            <h1>Quiz {quiz.data.lessonName}</h1>
            <div className="quiz">
              <h2 id="question" ref={questionElementRef}>question goes here</h2>
              <div id="answer-buttons" ref={answerButtonsRef}>
                <button className="quizbtn" type="button">answer 1</button>
                <button className="quizbtn" type="button">answer 2</button>
                <button className="quizbtn" type="button">answer 3</button>
                <button className="quizbtn" type="button">answer 4</button>
              </div>
              <button id="next-btn" ref={nextButtonRef} type="button" onClick={handleNext}>Next</button>
              <a href="/quizzes">
                <button id="quizzes-btn" ref={quizzesButtonRef} type="button">See other quizzes</button>
              </a>
            </div>
          </div>
        )}
      </>
    </div>
  );
};

export default Questions;
