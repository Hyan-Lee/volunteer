import {
	defineStore
} from 'pinia';
export const useDataStore = defineStore('data', {
	state: () => ({
		batchId: null,
		userId: null,
		role: null,
		coursesList: []
	}),

	// 定义操作
	actions: {
		// 更新课程列表
		updateCoursesList(newCoursesList) {
			this.coursesList = newCoursesList;
		},
		setBatchId(id) {
			this.batchId = id;
		},
		setUserId(id) {
			console.log(id)
			this.userId = id;
		},
		setRole(id) {
			console.log('role',id)
			this.role = id;
		},
		// 清空所有数据
		clearData() {
			this.coursesList = [];
			this.batchId = null;
			this.userId = null;
		},
	},
	getters: {

	},

});
export default useDataStore;