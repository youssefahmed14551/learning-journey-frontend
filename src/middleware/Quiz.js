import React from 'react'
import ShowStudentQuiz from '../pages/student/ShowStudentQuiz.js';

import { getAuthUser } from '../helper/Storage.js'
import ShowTeacherQuiz from '../pages/Teacher/ShowTeacherQuiz.js';

const ShowQuiz = () => {

    const Auth = getAuthUser();

    if(Auth && Auth.role === "TEACHER") {
        return (
            <ShowTeacherQuiz/>
        )
        
    }else {
        return (
            <ShowStudentQuiz/>
        )
    }
  
}

export default ShowQuiz