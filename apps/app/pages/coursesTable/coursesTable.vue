<template>
	<view class="schedule-container">
		<!-- 顶部导航 -->
		<view class="header">
			<text class="title">课表</text>
			<u-icon :name="isWeekView ? 'list' : 'grid'" size="24" @click="toggleView"></u-icon>
		</view>
		<scroll-view scroll-x class="week-selector" :show-scrollbar="false">
			<view v-for="week in 18" :key="week" :class="['week-item', currentWeek === week ? 'active' : '']"
				@click="selectWeek(week)">
				<text>第{{ week }}周</text>
			</view>
		</scroll-view>


		<scroll-view scroll-y class="schedule-content" @refresherrefresh="refreshSchedule" :refresher-enabled="true"
			:refresher-triggered="isRefreshing">
			<view class="week-view">
				<!-- 时间轴 -->
				<view class="time-axis">
					<view class="time-slot" v-for="slot in timeSlots" :key="slot">
						<text>{{ slot }}</text>
					</view>
				</view>

				<!-- 课程网格 -->
				<view class="course-grid">
					<view class="weekday-header">
						<view v-for="day in weekDays" :key="day" class="weekday-item">
							<text>{{ day }}</text>
						</view>
					</view>

					<view class="course-content">
						<view v-for="course in scheduleData" 
							:key="course.courseId" 
							:class="['course-card', { 
								'conflict': course.conflict, 
								'disabled': !course.isShow 
							}]" 
							:style="{ 
								left: course.left, 
								top: course.top,
								backgroundColor: colorList[course.courseId]
							}" 
							@click="course.isShow ? showCourseDetail(course) : null">
							<text class="course-name">{{ course.courseName }}</text>
							<br>
							<text class="teacher-name">{{ course.teacherName }}</text>
							<br>
							<text class="classroom">{{ course.classroomName }}</text>
							<br>
							<text v-if="!course.isShow" class="not-this-week">[非本周]</text>
						</view>
					</view>
				</view>
			</view>
		</scroll-view>

		<!-- 课程详情弹窗 -->
		<u-popup :show="showPopup" mode="center" @close="closeDetail" round="16" :overlay="true" :mask-close-able="true"
			style="position: fixed;">
			<view class="course-detail">
				<view class="detail-header">
					<text class="detail-title">课程详情</text>
					<u-icon name="close" size="24" @click="closeDetail"></u-icon>
				</view>
				<view class="detail-content" v-if="selectedCourse">
					<view class="detail-item">
						<text class="label">课程名称：</text>
						<text>{{ selectedCourse.courseName }}</text>
					</view>
					<view class="detail-item">
						<text class="label">任课教师：</text>
						<text>{{ selectedCourse.teacherName }}</text>
					</view>
					<view class="detail-item">
						<text class="label">上课教室：</text>
						<text>{{ selectedCourse.classroomName }}</text>
					</view>
					<view class="detail-item">
						<text class="label">班级：</text>
						<text>{{ selectedCourse.className }}</text>
					</view>
					<view class="detail-item">
						<text class="label">时间段：</text>
						<text>{{ selectedCourse.timeSlot }}</text>
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		useDataStore
	} from '@/store/store.js';
	import api from '@/api/api.js'
	const currentWeek = ref(null);
	const isRefreshing = ref(false);
	const selectedCourse = ref(null);
	const showPopup = ref(false);
	const dataStore = useDataStore();

	const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
	const timeSlots = ['1-2节', '3-4节', '5-6节', '7-8节', '9-10节'];

	const scheduleData = ref([]);


	/* const courseColors = {
		1: '#E8F5E9',  // 浅绿色
		2: '#F3E5F5',  // 浅紫色
		3: '#E3F2FD',  // 浅蓝色
		4: '#FFF3E0',  // 浅橙色
		5: '#F5F5F5',  // 浅灰色
		6: '#E0F7FA',  // 浅青色
		7: '#FFF8E1',  // 浅黄色
		8: '#FCE4EC',  // 浅粉色
		9: '#E8EAF6',  // 浅靛蓝色
		10: '#EFEBE9', // 浅棕色
	}; */
	const courseColors = {
		1: '#78cdd1',  // 绿色
		2: '#918597',  // 紫色
		3: '#7bbfea',  // 蓝色
		4: '#deab8a',  // 橙色
		5: '#f7acbc',  // 粉色
		6: '#a1afc9',  // 青色
		7: '#867892',  // 紫色
		8: '#d3b17d',  // 黄色
		9: '#7bcfa6',  // 靛蓝色
		10: '#72baa7', // 绿色
	}

	/* const getCourseColor = (courseId) => {
		return courseColors[courseId % 10 + 1] || '#E6F7FF';
	}; */

	const selectWeek = (week) => {
		console.log(week)
		currentWeek.value = week;
		fetchScheduleData();
	};

	const refreshSchedule = () => {
		isRefreshing.value = true;
		fetchScheduleData();
	};

	const showCourseDetail = (course) => {
		selectedCourse.value = course;
		showPopup.value = true;
	};

	const closeDetail = () => {
		showPopup.value = false;
	};

	const colorList=ref({})
	const fetchScheduleData = async () => {
		
			const data = {
				batchId: 3,
				currentWeek: currentWeek.value
			}
			/* if (!currentWeek.value){
				data={
					batchId: dataStore.batchId
				}
			} */
			// 模拟接口调用
			/* const response = {
				code: 200,
				msg: '成功',
				data: [{
                "scheduleId": 2836,
                "processDetailId": null,
                "className": "软件一班",
                "classId": 1,
                "timeSlot": "1-2",
                "classroomName": "1301",
                "classroomId": 3,
                "courseName": "高等数学上",
                "courseId": 1,
                "weekFlag": 3,
                "teacherName": "主教官",
                "teacherId": 2,
                "conflict": true,
                "isShow": true
            },
            {
                "scheduleId": 2841,
                "processDetailId": null,
                "className": "软件一班",
                "classId": 1,
                "timeSlot": "4-3",
                "classroomName": "3302",
                "classroomId": 25,
                "courseName": "太极拳",
                "courseId": 10,
                "weekFlag": 3,
                "teacherName": "主教官",
                "teacherId": 2,
                "conflict": false,
                "isShow": true
            },
            {
                "scheduleId": 2844,
                "processDetailId": null,
                "className": "软件一班",
                "classId": 1,
                "timeSlot": "2-4",
                "classroomName": "1301",
                "classroomId": 3,
                "courseName": "高等数学上",
                "courseId": 1,
                "weekFlag": 3,
                "teacherName": "主教官",
                "teacherId": 2,
                "conflict": false,
                "isShow": false
            },
					
				]
			}; */
			console.log(data)
			const response = (await api.getSchedule(data)).data

			if (response.code === 200) {
				/* scheduleData.value = response.data.regularSchedules; */
				scheduleData.value = processScheduleData(response.data.regularSchedules);
				const coursesId=[...new Set(scheduleData.value.map(item=>item.courseId))]
				let index=0
				coursesId.forEach(item=>{
					colorList.value[item]=courseColors[index%10+1]
					index++
				}) 
			} else {
				uni.showToast({
					title: response.msg,
					icon: 'none'
				});
			}
		
		
			isRefreshing.value = false;
		
	};

	const processScheduleData = (courses) => {
		return courses.map(course => {
			const [day, slot] = course.timeSlot.split('-').map(Number);
			return {
				...course,
				left: `${(day - 1) * 14.28}%`,
				top: `${(slot - 1) * 18.5}vh`
			};
		});
	};
	// 初始加载
	fetchScheduleData();
</script>

<style lang="css" scoped>
	.schedule-container {
		display: flex;
		flex-direction: column;
		min-height: 120vh;
		/* global 94%+ browsers support */
background: linear-gradient(180deg,#cca8df65 0%,#cfc5fc46 20%,#ffffff 100%); 

/* safari 5.1+,chrome 10+ */
background: -webkit-linear-gradient(180deg,#BE8CD7 0%,#F7FCC5 43.37%,#FFFFFF 100%);

/* ff 3.6+ */
background: -moz-linear-gradient(180deg,#BE8CD7 0%,#F7FCC5 43.37%,#FFFFFF 100%);

/* opera 11.10+ */ 
background: -o-linear-gradient(180deg,#BE8CD7 0%,#F7FCC5 43.37%,#FFFFFF 100%);

/* ie 10+ */
background: -ms-linear-gradient(180deg,#BE8CD7 0%,#F7FCC5 43.37%,#FFFFFF 100%);
		position: relative;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 20rpx 30rpx;
		background-color: transparent;
		flex-shrink: 0;
		position: relative;
		top:4vh;
		margin-bottom: 1vh;
	}

	.title {
		position: relative;
		font-size: 20px;
		font-weight: 500;
		color: #59505f;
		align-items: center;
		left: 43%;
	}

	.week-selector {
		position: relative;
		top:2vh;
		display: flex;
		padding: 20rpx 0;
		background-color: transparent;
		white-space: nowrap;
		flex-shrink: 0;
		border-bottom: 1px solid #a5a4a46e;
	}

	.week-item {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 10rpx 30rpx;
		margin: 0 10rpx;
		border-radius: 30rpx;
		font-size: 14px;
		color: #5b5163;
	}

	.week-item.active {
		background-color: #a49bb4;
		color: #ffffff;
	}

	.schedule-content {
		position: relative;
		top:2vh;
		flex: 1;
		overflow: auto;
		height: calc(170vh - 12vh);
	}

	.week-view {
		display: flex;
		min-height: 100%;
		background-color: transparent;
	}

	.time-axis {
		position: relative;
		top: 40px;
		width: 70rpx;
		flex-shrink: 0;
		background-color: transparent;
		border-right: 1px solid #ebeef5;
		color:#5b5163
	}

	.time-slot {
		height: 18vh;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 12px;
		color: #5b5163;
		border-bottom: 1.5px solid #797a7a25;
		background-color: transparent;
	}

	.course-grid {
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.weekday-header {
		display: flex;
		height: 80rpx;
		background-color: transparent;
		border-bottom: 1px solid #ebeef5;
	}

	.weekday-item {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 14px;
		color: #5b5163;
	}

	.course-content {
		flex: 1;
		position: relative;
		background-color: transparent;
	}

	.course-card {
		position: absolute;
		width: 13.28%;
		height: 138px;
		padding: 10rpx;
		background-color: #e6f7ff;
		border-radius: 8rpx;
		font-size: 12px;
		color: #666666;
		box-sizing: border-box;
		transition: all 0.3s ease;
		border-right: 3px solid rgba(98, 69, 105, 0.096);
    	border-bottom: 2px solid rgba(167, 119, 179, 0.24);
	}

	.course-card.disabled {
		opacity: 0.5;
		cursor: not-allowed;
		background-color: #f5f5f5;
	}

	.not-this-week {
		position: absolute;
		bottom: 4rpx;
		right: 4rpx;
		font-size: 10px;
		color: #999;
	}

	.course-card.conflict {
		background-color: #fff1f0;
	}

	.course-card.hidden {
		opacity: 0.5;
	}

	.course-name {
		font-weight: 500;
		margin-bottom: 8rpx;
		position: relative;
		font-size: 12px;
		/* color: #333333cc; */
		color:#ffffff;

	}

	.teacher-name,
	.classroom{
		/* color: #666666e3; */
		color:#ffffff;
		margin-top: 6px;
		font-size: 12px;
	}

	.week-flag {
		position: absolute;
		top: 10rpx;
		right: 10rpx;
		font-size: 12px;
		color: #4080ff;
	}

	.list-view {
		padding: 20rpx;
	}

	.list-item {
		margin-bottom: 20rpx;
		padding: 20rpx;
		background-color: #ffffff;
		border-radius: 8rpx;
	}

	.list-item.conflict {
		background-color: #fff1f0;
	}

	.list-item.hidden {
		opacity: 0.5;
	}

	.course-info {
		display: flex;
		justify-content: space-between;
		margin-bottom: 10rpx;
	}

	.detail-info {
		display: flex;
		flex-wrap: wrap;
		gap: 10rpx;
		color: #666666;
		font-size: 12px;
	}

	.course-detail {
		width: 600rpx;
		/* background-color: #e4b7f1; */
		border-radius: 16rpx;
		padding: 30rpx;
		position: fixed;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		z-index: -999;
		background-color: #fffffff8;
		backdrop-filter: blur(10px);
    	-webkit-backdrop-filter: blur(10px);
		
		color: #7a5c81;
	}

	.detail-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30rpx;
	}

	.detail-title {
		font-size: 18px;
		font-weight: 600;
	}

	.detail-item {
		
		margin-bottom: 20rpx;
	}

	.label {
		
		margin-right: 10rpx;
	}
</style>