import React from 'react'
import ShowLessonsStudent from '../pages/student/ShowLessonsStudent.js'
import { getAuthUser } from '../helper/Storage.js'
import ShowLessonsTeacher from '../pages/Teacher/ShowLessonsTeacher.js'


const ShowLessons = () => {
console.log("sssssss")

    const Auth = getAuthUser();
    if (Auth && Auth.role === "TEACHER") {
        
        return (
            <ShowLessonsTeacher/>
        )
    } else {
        return (
            <ShowLessonsStudent/>
        )
    }
}

export default ShowLessons;