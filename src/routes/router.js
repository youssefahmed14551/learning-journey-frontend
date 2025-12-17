import { createBrowserRouter} from "react-router-dom";
import Login from "../pages/auth/login";
import App from "../App";
import Error from "../pages/error/Error";
// import Home from '../pages/Home/Home'
// import App from "../App";
// import Error from "../pages/Error/Error";
// import Contact from "../pages/contact/Contact";
// import Summarization from "../pages/Summarization/Summarization";
// import Register from "../pages/Auth/Register";
// import LessonAddition from "../components/Lessons/Teacher/LessonAddition";

// import ShowQuiz from "../components/Quizzes/ShowQuiz";
// import ShowReports from "../pages/Reports/ShowReports";
// import Questions from "../pages/Questions/Questions";
// import TeacherQuizReport from "../pages/Reports/Teacher/TeacherQuizReport";
// import TeacherDashboard from "../pages/Admin/TeacherDashboard";
// import ParentDashboard from "../pages/Admin/ParentDashboard";
// import UpdateDashboard from "../pages/Admin/DashboardFunctions/UpdateDashboard";
// import ModelAnswer from "../pages/ModelAnswer/ModelAnswer";

import Guest from "../middleware/Guest";
import Admin from "../middleware/Admin";
import User from "../middleware/User";
import Register from "../pages/auth/register";
import Home from "../pages/home/home";
import StudentDashboard from "../pages/admin/StudentDashboard";
import TeacherDashboard from "../pages/admin/TeacherDashboard";
import ParentDashboard from "../pages/admin/ParentDashboard";
import UpdateDashboard from "../pages/admin/UpdateDashboard";
import AddChild from "../pages/admin/AddChild";
import Account from "../pages/user/Account";
import ShowLessons from "../middleware/Lessons";
import ShowQuiz from "../middleware/Quiz";
import Questions from "../pages/Questions/Questions";
import ModelAnswer from "../pages/ModelAnswer/ModelAnswer";
import Contact from "../pages/contact/Contact";
import ShowReports from "../middleware/ShowReports";
import ShowQuizPT from "../pages/parent/ShowQuizPT";
import LessonAddition from "../pages/Teacher/LessonAddition";
import TeacherQuizReport from "../pages/Teacher/TeacherQuizReport";
import Summarization from "../pages/Summarization/Summarization";
// import Admin from "../middleware/Admin";
// import User from "../middleware/User";
// import Login from "../pages/auth/login";


export const router = createBrowserRouter([
 {
    path: "",
    element: <App />,
    errorElement: <Error />,
        children: [
           
        // GUEST MIDDLEWARE 
        {
            element: <Guest />,
            children: [
               {
                    path: "/",
                    element: <Login/>,
                },
            ]
        },
        
        //ADMIN MIDDLEWARE
        {
            
            element: <Admin />,
            children: [
            {
                path: "/registration",
                element: <Register/>
            },
            {
                path: "/student",
                element: <StudentDashboard />
            }, 
            {
                path: "/teacher",
                element: <TeacherDashboard/>
            },  
            {
                path: "/parent", 
                children: [
                    {
                        path: "",
                        element: <ParentDashboard />,
                    },
                    {
                        path: ":id",
                        element: <AddChild/>
                    },
                ]
            },
             {
                path: ":updateId",
                element: <UpdateDashboard/>
            },
        ]},



        // // USER MIDDLEWARE
        {
            element: <User />,
            children: [
             {
                path: "/home",
                element: <Home />,
            },
            {
                path: "/account",
                element: <Account/>
            },
            {
                path: '/lessons',
                children : [
                    {
                        path : "",
                        element : <ShowLessons/>
                    },
                    {
                        path : ':id',
                        element : <Summarization/>
                    }
                ]
            },
              {
            path: "/quizzes",   
            children: [
                {
                    path: "",
                    element: <ShowQuiz />
                },
                {
             path: ":id",
            element: <Questions/>,
                }
            ]
        },
        {
            path: "/showQuizPT",
            children : [
                {
                    path : ':id',
                    element : <ShowQuizPT/>
                }
            ]
        },
                {
            path: '/modelAnswer',
            children : [
                {
                    path : ':id',
                    element : <ModelAnswer/>
                }
            ]
        },       
        {
        path: "/contact",
        element: <Contact/>,
        },
               {
            path: '/reports',
            children : [
                {
                    path : "",
                    element : <ShowReports/>
                },
                {
                    path : ':id',
                    element : <TeacherQuizReport/>
                }
            ]
        },
        
        {
            path: '/addition',
            element: <LessonAddition/>
        },
   
        ]},

      
 
        

        
        //     ]
        // },   
    
    ]
    }
]);
