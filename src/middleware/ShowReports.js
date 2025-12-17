import React from 'react'
// import ParentReport from './Parent/ParentReport'
import StudentReport from '../pages/Reports/Student/StudentReport.js';
// import TeacherReport from './Teacher/TeacherReport';
import { getAuthUser } from '../helper/Storage.js'
import ParentReport from '../pages/Reports/Parent/ParentReport.js';
import TeacherReport from '../pages/Teacher/TeacherReport.js';

const ShowReports = () => {

    const Auth = getAuthUser();

    if(Auth && Auth.role === 'STUDENT'){
        return ( <StudentReport/>)
    } else if (Auth && Auth.role ==='TEACHER'){
        return (<TeacherReport/>)
    }else {
        return(<ParentReport/>)
    }
    
}
export default ShowReports;
