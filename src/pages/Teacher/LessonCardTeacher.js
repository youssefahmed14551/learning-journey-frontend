import React ,{useState , useEffect} from "react";
import '../../style/LessonsCard.css'
import studytime from '../../assets/study-time.png'
import axios from "axios";
import { Alert } from "@material-tailwind/react";
import api from "../../services/api";
import { Link } from "react-router-dom";

const LessonCardTeacher = (props) => {


  const [showAlert, setShowAlert] = useState(false);

  const [lesson,setLessons] = useState({
    loading : true,
    results : [],
    err : null,
    success : ""
  })


  const deleteLessson = (_id) => {
    api.deleteLesson(_id)
    .then((resp) =>{
      props.onDelete();
    })
    .catch((err)=>{
      setLessons({...lesson, err: err.message })
    })
  }

  const generateQuiz = (_id) => {
    // setShowAlert(true); 
    // axios.post(`${process.env.REACT_APP_API_URL}/quizes/` + _id, null, {
    //   headers: {
    //     Authorization: `Bearer ${Auth.token}`
    //   }
    // })
    // .then((resp) =>{
    // setLessons({...lesson,success:"Generated"})
    // })
    // .catch((err)=>{
    //   console.log(err.message)
    //   setLessons({...lesson, err: err.response.data.error.message })
    // })
  }
  

  return (

    <div className="card-lesson">
      {lesson.err && (
        <Alert color="red">
          {lesson.err}
      </Alert>
      )}
          
      <div className="lessonCard py-2">  
        <div class="mainCardLesson mx-1 p-4 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-600 dark:border-gray-700">
          <img src={studytime} height={50} alt=""/>
          <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{props.name}</h5>
           <Link to={`/lessons/${props._id}`}>

            <button type="button"  class=" text-green-700 hover:text-white border border-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300 font-large rounded-lg text-base px-4 py-2.5 text-center me-2 mb-2 dark:border-green-500 dark:text-green-500 dark:hover:text-white dark:hover:bg-green-600 dark:focus:ring-green-900">
              Get Summary
     
            </button>
          </Link>
          <button type="button" class=" text-red-700 hover:text-white border border-red-700 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 font-large rounded-lg text-base px-4 py-2.5 text-center me-2 mb-2 dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900" onClick={(e)=>{deleteLessson(props._id)}}>Delete Lesson</button>
          {showAlert && (  
            <Alert color="blue">
              Quiz is being generated!
            </Alert>
          )}
        </div>
    </div>
    </div>
  )
}

export default LessonCardTeacher;