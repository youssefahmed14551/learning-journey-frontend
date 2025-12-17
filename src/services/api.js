import axios from 'axios';
import { setAuthUser, getAuthUser } from "../helper/Storage";

const Auth = getAuthUser();

async function sendRequest(url, options) {
    try {
        const response = await axios(url, options);
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data?.msg || error.response.data.error?.message || 'Request failed');
        } else if (error.request) {
            throw new Error('No response received from server');
        } else {
            throw new Error('An error occurred while making the request');
        }
    }
}

function createRequestOptions(method, body = null) {
    const Auth = getAuthUser(); 
    const headers = {
        'Content-Type': 'application/json',
    };

    if (Auth && Auth.token) {
        headers['Authorization'] = `Bearer ${Auth.token}`;
    }

    const options = {
        method,
        headers,
    };

    if (body && method !== "GET") {
        options.data = body;
    }

    return {
        ...options,
        url: `${process.env.REACT_APP_API_URL}`,
    };
}


async function loginRequest(credentials) {
    const options = createRequestOptions('POST', credentials);
    return await sendRequest(options.url + '/user/login', options);
}

async function registerRequest(data) {
    const options = createRequestOptions("POST", data);
    return await sendRequest(options.url + '/user/register', options);
}

async function getAllStudents() {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + '/user?role=student', options);
}

async function getAllTeachers() {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + '/user?role=teacher', options);
}

async function getAllParents() {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + '/user?role=parent', options);
}

async function updateUser(id, data) {
    const options = createRequestOptions("PUT", data);
    return await sendRequest(options.url + '/user/' + id, options);
}

async function getUserById(id) {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + '/user/' + id, options);
}

async function deleteUser(id) {
    const options = createRequestOptions("DELETE");
    return await sendRequest(options.url + '/user/' + id, options);
}

async function addChild(id, data) {
    const options = createRequestOptions("PUT", data);
    return await sendRequest(options.url + '/user/Parent/' + id, options);
}

async function getUserAccount() {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + '/user/Account', options);
}

async function uploadProfileImage(imageFile) {
    const Auth = getAuthUser();
    if (!Auth || !Auth.token) {
        throw new Error("User is not authenticated");
    }

    const formData = new FormData();
    formData.append("profileImage", imageFile);

    const options = {
        method: 'POST',
        url: `${process.env.REACT_APP_API_URL}/user/profileImage`,
        headers: {
            'Authorization': `Bearer ${Auth.token}`,
            'Content-Type': 'multipart/form-data',
        },
        data: formData,
    };

    try {
        const response = await sendRequest(options.url, options);
        return response;
    } catch (error) {
        throw new Error(error.message || 'Image upload failed');
    }
}

async function getLessons() {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + '/lessons', options);
}

async function searchLessons(name) {
    const options = createRequestOptions("GET");
    return await sendRequest(`${options.url}/lessons/search?name=${encodeURIComponent(name)}`, options);
}

async function deleteLesson(id) {
    const options = createRequestOptions("DELETE");
    return await sendRequest(options.url + '/lessons/' + id, options);
}

async function getQuizes() {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + '/quizes', options);
}

async function deleteQuiz(id) {
    const options = createRequestOptions("DELETE");
    return await sendRequest(options.url + '/quizes/' + id, options);
}

async function getQuestions(id) {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + `/quizes/${id}`, options);
}

async function getModelAnswer(id) {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + `/modelAnswer/${id}`, options);
}

async function getStudentReports(id) {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + `/api/quizzes/user/${id}`, options);
}

async function getParentReport(id) {
    const options = createRequestOptions("GET");
    return await sendRequest(`${options.url}/api/quizzes/getChildrenResultsOfSpecificParent/${id}`, options);
}


async function getTeacherReport() {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + '/api/quizzes/quiz-results', options);
}

async function getQuizReport(id) {
    const options = createRequestOptions("GET");
    return await sendRequest(options.url + "/report/" + id, options);
}

async function submitAnswers(id, data) {
    const options = createRequestOptions("POST", data);
    return await sendRequest(options.url + `/Answers/${id}`, options);
}

export default {
    loginRequest,
    registerRequest,
    getAllStudents,
    getAllTeachers,
    getAllParents,
    updateUser,
    getUserById,
    deleteUser,
    addChild,
    getUserAccount,
    uploadProfileImage,
    getLessons,
    getQuizes,
    getQuestions,
    getModelAnswer,
    submitAnswers,
    getStudentReports,
    getParentReport,
    searchLessons,
    deleteLesson,
    deleteQuiz,
    getQuizReport,
    getTeacherReport
};
