<template>
	<view class="leave-container">
		 <view class="header">
        <up-icon name="arrow-left" size="25" color="#333335" @click="goBack" style="position:relative;
		top:10px;left:5px"></up-icon>
        <uni-icons type="more-filled" size="24" color="#333333"></uni-icons>
      </view> 
		<!-- 表单区域 -->
		<view class="form-section">
      <view class="form-item">
        <view class="form-label">请假原因</view>
        <textarea v-model="leaveReason" class="reason-input" placeholder="请输入请假原因" />
      </view>
      <view class="form-item">
        <view class="form-label">选择星期</view>
        <view class="time-picker" @click="showWeekPicker = true">
          <text>{{ selectedWeek || '请选择星期' }}</text>
          <u-icon name="arrow-down" size="16" color="#666666"></u-icon>
        </view>
        <up-picker :show="showWeekPicker" 
		:columns="[weekOptions]" 
		@confirm="onWeekConfirm"
		@cancel="showWeekPicker = false"
		confirmColor="#564668"
		activeItemColor="#564668"
		>
		</up-picker>
      </view>
      <view class="form-item">
        <view class="form-label">选择节次</view>
        <view class="time-picker" @click="showPeriodPicker = true">
          <text>{{ selectedPeriod || '请选择节次' }}</text>
          <u-icon name="arrow-down" size="16" color="#666666"></u-icon>
        </view>
		<up-picker :show="showPeriodPicker" 
		:columns="[periodOptions]" 
		@confirm="onPeriodConfirm"
		@cancel="showPeriodPicker = false"
		confirmColor="#564668"
		activeItemColor="#564668"
		>
		</up-picker>
      </view>
    </view>
		
		<view class="conflict-section">
			<view class="section-title">受影响的课程</view>
			<view v-if="conflictCourses.length === 0" class="empty-tip">无冲突课程</view>
			<view v-else class="course-list">
				<view v-for="course in conflictCourses" :key="course.scheduleId" class="course-card">
					<view class="course-info">
						<view class="course-name">{{ course.courseName }}</view>
						<view class="course-class">{{ course.className }}</view>
					</view>
					<view class="select-makeup" @click="toggleMakeup(course.scheduleId)">
						选择补课时间
						<u-icon :name="showMakeup ? 'arrow-up' : 'arrow-down'" size="16"
							color="#666666"></u-icon>
					</view>
					<view v-if="showMakeup" class="makeup-options">
						<view v-for="time in course.timeSlots" :key="time" class="makeup-option"
							:class="{ 'option-selected': selectedMakeup.some(item => item.chosenTimeSlot === time)}" @click="selectMakeupTime(time)">
							{{ getTimeName(time) }}
						</view>
					</view>
				</view>
			</view>
		</view>
		<!-- 已选补课信息 -->
		<view class="selected-makeup-section">
			<view class="section-title">已选补课信息</view>
			<view v-if="selectedMakeup.length === 0" class="empty-tip">暂无已选补课信息</view>
			<view v-else class="selected-list">
				<view v-for="item in selectedMakeup" :key="item" class="selected-item">
					<view class="selected-info">
						<view style="color:#564668;font-weight:bold;font-size:16px">{{ conflictCourses[0].courseName }}</view>
						<view>补课时间：{{ getTimeName(item.chosenTimeSlot) }}</view>
					</view>
					
					<u-icon name="trash" size="20" color="#FF5151" @click="deleteMakeup(index)"></u-icon>
				</view>
			</view>
		</view>
		<!-- 底部提交按钮 -->
		<view class="submit-section">
			<u-button class="submit-btn" text="提交申请" :loading="isSubmitting" @click="submitApplication" :disabled="!leavingData"
				color="#564668" shape="circle"></u-button>
		</view>
	</view>
</template>
 

<script setup>
import { ref,computed } from 'vue';
import api from '@/api/api.js'
import { useDataStore } from '@/store/store.js';
const leaveReason = ref('');
const startTime = ref('');
const endTime = ref('');
const isSubmitting = ref(false);
const showWeekPicker = ref(false);
const showPeriodPicker = ref(false);
const showMakeup = ref(false);
const dataStore = useDataStore();
const goBack=()=>{
	uni.navigateBack()
}
const weekOptions = ref(['周一', '周二', '周三', '周四', '周五','周六','周日']);
const periodOptions = ref(['第一节', '第二节', '第三节', '第四节', '第五节']);

const selectedWeek = ref(null);
const selectedPeriod = ref(null);
const selectedCourse=ref(null)

const constraintAssociationsId=ref(null)
const onWeekConfirm = (e) => {
  selectedWeek.value = e.value[0];
  showWeekPicker.value = false;
  if (selectedPeriod.value&&selectedWeek.value){
	console.log(leaveSession.value)
  }
};

const onPeriodConfirm = async(e) => {
  selectedPeriod.value = e.value[0];
  showPeriodPicker.value = false;
  if (selectedPeriod.value&&selectedWeek.value){
	console.log(leaveSession.value)
	console.log(dataStore.userId)
	const data={
		teacherId:dataStore.userId,
		leaveTimeSlots:[leaveSession.value],
		description:leaveReason.value
	}
	const res=await api.leavingData(data)
	console.log(res.data)

	conflictCourses.value=res.data.data
	constraintAssociationsId.value=res.data.data.data[0].constraintAssociationsId
	console.log(constraintAssociationsId,'id')

  }
};

const getTimeName=(time)=>{
	return `${weekOptions.value[time[0]-1]} ${periodOptions.value[time[1]-1]}`
}
const leaveSession = computed(() => {
  if (!selectedWeek.value || !selectedPeriod.value) return '';
  const weekIndex = weekOptions.value.indexOf(selectedWeek.value) + 1;
  const periodIndex = periodOptions.value.indexOf(selectedPeriod.value) + 1;
  return `${weekIndex}${periodIndex}`;
});

const conflictCourses = ref([
  {
	scheduleId:12,
    courseName: '高等数学',
    time: '2024-01-15 08:00-09:40',
    className: '计算机科学与技术2班',
    timeSlots: ["34","41","43","51","52","61","62",]
  }
]);

const selectedMakeup = ref([]);
const tempSelectedMakeup = ref([]);

const handleStartTimeChange = (value) => {
  startTime.value = value;
  if (endTime.value && endTime.value < startTime.value) {
    endTime.value = '';
  }
};

const handleEndTimeChange = (value) => {
  endTime.value = value;
};

const toggleMakeup = (id) => {
	selectedCourse.value=id
  	showMakeup.value = !showMakeup.value;
};

const selectMakeupTime = (time) => {
	selectedMakeup.value=[]
	selectedMakeup.value.push({
		scheduleId: selectedCourse.value,
		chosenTimeSlot: time
    });
};

const deleteMakeup = (index) => {
  selectedMakeup.value.splice(index, 1);
};
const leavingData=computed(() => {
  if (!leaveReason.value) return false;
  if (!selectedPeriod.value || !selectedWeek.value) return false;
  if (selectedMakeup.value.length === 0) return false;
  return true;
});
const submitApplication = async () => {
  if (!leaveReason.value) {
    uni.showToast({
      title: '请填写请假原因',
      icon: 'none'
    });
    return;
  }
  if (!selectedWeek.value || !selectedPeriod.value) {
    uni.showToast({
      title: '请选择请假节次',
      icon: 'none'
    });
    return;
  }
  isSubmitting.value = true;
  
	const data={
		constraintAssociationsId:constraintAssociationsId.value,
		adjustments:selectedMakeup.value,
	}
	console.log(data)
    const res = await api.submitLeaveApplication(data);
	if (res.code===200){
		uni.showToast({
			title: '提交成功',
			icon:'success'
		});
		leaveReason.value = '';
		selectedWeek.value = null;
		selectedPeriod.value = null;
		selectedMakeup.value = [];
	}
	else {
		uni.showToast({
			title: res.msg,
			icon:'none'
		});
	}
 
    isSubmitting.value = false;
  
};
</script>
<style scoped>

.leave-container {
    padding: 20rpx;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    /* background: linear-gradient(135deg, #e8f5fb 0%, #f9e9ee 100%); */
    min-height: 96vh;
    overflow-y: auto;
	margin-bottom: 38px;
	background: linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%); 
    background: -webkit-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -moz-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -o-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -ms-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
}

.header {
    font-weight: light;
    text-align: center;
    margin-bottom: 30rpx;
	background-color: transparent;
	width: 120%;
	position: relative;
	top:0px;

}

.form-section {
    background-color: #FFFFFF;
    border-radius: 12px;
    padding: 20rpx;
    margin-bottom: 20rpx; 
	position: relative;
	top:10px;
}

.form-item {
	margin-bottom: 30rpx;
}

.form-item:last-child {
	margin-bottom: 0;
}

.form-label {
	font-size: 16px;
	color: #564668;
	margin-bottom: 16rpx;
}

.reason-input {
	width: 100%;
	height: 200rpx;
	border: 1px solid #E5E5E5;
	border-radius: 8px;
	padding: 20rpx;
	font-size: 14px;
	box-sizing: border-box;
}

.time-picker {
	display: flex;
	justify-content: space-between;
	align-items: center;
	height: 88rpx;
	padding: 0 20rpx;
	border: 1px solid #E5E5E5;
	border-radius: 8px;
	font-size: 14px;
	color: #333333;
}

.conflict-section,
.selected-makeup-section {
	background-color: #FFFFFF;
	border-radius: 12px;
	padding: 30rpx;
	margin-bottom: 30rpx;
	position: relative;
	top:15px;
}

.section-title {
	font-size: 19px;
	font-weight: bold;
	color: #564668;
	margin-bottom: 20px;
	height: auto;
}

.empty-tip {
	text-align: center;
	color: #999999;
	font-size: 14px;
	padding: 40rpx 0;
}
.course-list {
    display: flex;
    flex-direction: column;
    gap: 20rpx;
	height: auto;
}
.course-card {
	position: relative;
    width: 100%;
    min-height: 160rpx;
    height: auto;
    background-color: #fff;
}


.course-info {
    margin-bottom: 16rpx;
}

.course-name {
    font-size: 28rpx;
    font-weight: 400;
    color: #564668;
    margin-bottom: 12rpx;
}

.course-time,
.course-class {
    font-size: 24rpx;
    color: #858585;
    margin-bottom: 8rpx;
}

.select-makeup {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12rpx 0;
    color: #564668;
    font-size: 24rpx;
    border-top: 1px solid #f5f5f5;
    margin-top: 12rpx;
}

.makeup-options {
	margin-top: 20rpx;
	border-top: 1px solid #E5E5E5;
	padding-top: 20rpx;
}

.makeup-option {
	padding: 20rpx;
	margin-bottom: 16rpx;
	font-size: 12.5px;
	color: #333333;
}

.option-selected {
    border: 1px solid #564668;
    color: #564668;
    border-radius: 4px;
}


.selected-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 20rpx;
	border: 1px solid #E5E5E5;
	border-radius: 8px;
	margin-bottom: 16rpx;
}

.selected-info {
	font-size: 14px;
	color: #333333;
}

.submit-section {
    position: relative;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 20rpx;
    background-color: transparent;
    z-index: 1;
}

.submit-btn {
	position: relative;
    width: 100%; 
    background-color: #564668;
    color: #FFFFFF;
    font-size: 16px;
    height: 88rpx;
    line-height: 88rpx;
    border-radius: 44rpx;
}

.submit-btn:active {
	opacity: 0.8;
}
</style>