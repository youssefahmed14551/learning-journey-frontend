import React ,{useState , useEffect} from "react";
import StudentQuizCard from './StudentQuizCard'
import '../../style/ShowQuizTeacher.css'
import axios from "axios";
import api from "../../services/api";


const ShowStudentQuiz = () => {



  const [quizzes,setQuizzes] = useState({
    loading : true,
    results : [],
    err : null
  })

  const loadQuizzes = () => {
    setQuizzes({ ...quizzes, loading: true });
  api.getQuizes()
      .then(resp => {
        setQuizzes({ ...quizzes, results: resp.data.quiz, loading: false });
      })
      .catch(err => {
        setQuizzes({ ...quizzes, loading: false, err: err.message });
      });
  };

   useEffect ( ()=>{
    loadQuizzes();
  }, [])
console.log(quizzes.results);
return (

  <div className='bodyTeacherQuiz p-3' >
    
     {quizzes.loading === true && (
        <div className="flex items-center justify-center h-screen">
        {/* <Spinner className="h-12 w-12" /> */}
      </div>
     )}
      <div className='row-auto'>
      <div class="gridContainer grid grid-cols-6 gap-4">
      {quizzes.results && quizzes.results.map((quiz,index) => (
            <StudentQuizCard key={quiz._id}  _id ={quiz._id} lessonName={quiz.lessonName} />
          ))}
      </div>
    </div>
     </div>
)
}
export default ShowStudentQuiz