import axios from './axios';
import { $http } from "@escook/request-miniprogram";

$http.baseUrl = "http://192.168.100.62:8080";
//登录
const login = (data) => {
	console.log(data)
	const res=$http.post("/user/common/login/user", data)
	console.log(res.data)
	return res;
}
//注册
const studentRegister = (data) => {
	return $http.post("/user/common/student/register", data);
}


const submitComment = (data) => {
	return $http.put("/user/feedback/submit", data);
}
const selectTime = (data) => {
	return $http.post("/admin/schedule/batch/query", data);
}
const submitTerm = (data) => {
	return $http.post(`/user/common/check/semester?batchId=${data.batchId}&batchCode=${data.batchCode}`);
}
const submitTime = (data) => {
	return $http.post("/user/feedback/favorite/time", data);
}
const getTerm = (data) => {
	return $http.get("/admin/schedule/batch/query", data);
}
const getCampus = (data) => {
	return $http.post("/admin/campus/query", data);
}
const getScheduleArchive = (data) => {
	return $http.get(`/admin/schedule/get/archive/v3?campusId=${data.campusId}&batchId=${data.batchId}`)
}
const getSchedule = (data) => {
	if (data.currentWeek) {
		return $http.get(`/user/common/query?batchId=${data.batchId}&currentWeek=${data.currentWeek}`)
	} else return $http.get(`/user/common/query?batchId=${data.batchId}`)
}
const leavingData = (data) => {
	return $http.post("/user/teacher/leave", data);
}
const submitLeaveApplication = (data) => {
	return $http.post("/user/teacher/save", data)
}
const getUserMessageList = (data) => {
	return $http.post("/user/message/list", data)
}
const getMessage = (id) => {
	return $http.get(`/user/message/detail?messageId=${id}`)
}
const updateMessageStatus = (data) => {
	return $http.post('/user/message', data)
}
const getEvaluationList = (data) => {
	return $http.post("/user/feedback/query", data)
}
const submitCourses = (data) => {
	return $http.post("/user/teacher/apply", data)
}
const getCoursesList = () => {
	return $http.get("/user/teacher/teach/list")
}
const getClassroom = (data) => {
	return $http.get(`/user/classroom/available?campusId=${data}`)
}
const getType = () => {
	return $http.get('/user/classroom/type')
}
const reserveClassroom = (data) => {
	return $http.post("/user/classroom/book", data)
}
const getDegreeCourseList = () => {
	return $http.get("/user/teacher/teach/list/degree")
}
const submitTaughtCourses = (data) => {
	return $http.post("/user/teacher/admit/teach/list", data)
}
const aiQuestion = (data) => {
	return $http.post("/assistant/ask/schedule", data)
}
export default {
	aiQuestion,
	submitTaughtCourses,
	getDegreeCourseList,
	submitTerm,
	reserveClassroom,
	getType,
	getClassroom,
	getCoursesList,
	submitCourses,
	getEvaluationList,
	updateMessageStatus,
	getMessage,
	getUserMessageList,
	submitLeaveApplication,
	leavingData,
	getSchedule,
	getCampus,
	getScheduleArchive,
	login,
	studentRegister,
	submitComment,
	submitTime,
	selectTime,
	getTerm
}