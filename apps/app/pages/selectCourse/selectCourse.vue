<template>
	<view class="container">
		<view class="header">
			<u-button class="back-btn" @click="goBack">
				<u-icon name="arrow-left" size="40" color="#564668aa"></u-icon>
			</u-button>
		</view>
		<view class="description-area">
			<text class="description">请选择您本学期希望授课的课程</text>
		</view>

		 <!-- 课程分类标签 -->
		 <view class="course-tabs">
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'taught' }"
        @click="currentTab = 'taught'"
      >
        历史提交课程
      </view>
      <view
        class="tab-item" 
        :class="{ active: currentTab === 'all' }"
        @click="currentTab = 'all'"
      >
        未教授课程
      </view>
    </view>
		<scroll-view class="course-list" scroll-y>
			<view class="select-all">
				<label class="checkbox-wrap">
					<checkbox :checked="isAllSelected" :disabled="loading" @click="handleSelectAll(!isAllSelected)" />
					<text>全选</text>
				</label>
				<text class="selected-count">已选 {{ selectedCourses.length+selectedTaughtCourses.length }} 门</text>
			</view>
			<view class="course-items">


			<template v-if="currentTab === 'taught'">
          <view v-for="course in taughtCourses" :key="course.courseId" class="course-item"
            :class="{ 'course-item-disabled': (course.status === 1||course.status===0) }" 
            >
            <!-- 课程项内容保持不变 -->
            <view class="course-left">
              <checkbox :value="course.courseId" :checked="selectedTaughtCourses.includes(course.teacherCourseMapId)"
                :disabled="course.status === 1 || loading || course.status === 0"
				@click.stop="addTaughtCourse(course)" />
              <text class="course-name">{{ course.courseName }}</text>
            </view>
            <view :class="['status-tag', getStatusClass(course.status)]">
              {{ getStatusText(course.status) }}
            </view>
          </view>
        </template>
        
        <template v-else>
          <view v-for="course in allCourses" :key="course.courseId" class="course-item"
            :class="{ 'course-item-disabled': (course.status === 1||course.status===0) }" 
            >
            <!-- 课程项内容保持不变 -->
            <view class="course-left">
              <checkbox :value="course.courseId" :checked="selectedCourses.includes(course.courseId)"
                :disabled="course.status === 1 || loading || course.status === 0" 
				@click.stop="addCourse(course)" />
              <text class="course-name">{{ course.courseName }}</text>
            </view>
            <view :class="['status-tag', getStatusClass(course.status)]">
              {{ getStatusText(course.status) }}
            </view>
          </view>
        </template>
			</view>
		</scroll-view>

		<view class="submit-wrap">
			<u-button class="submitButton" :disabled="!canSubmit" :loading="loading" @click="handleSubmit"
				>
				提交选课
			</u-button>
		</view>
	</view>
</template>

<script setup>
import api from '@/api/api.js'
	import {
		ref,
		computed,
		onMounted
	} from 'vue';

const currentTab = ref('taught');
	// 添加返回函数
	const goBack = () => {
		uni.navigateBack();
	};

	onMounted(() => {
		/* getCoursesList() */
	})

	// 添加按钮样式
	const submitBtnStyle = {
		width: '100%',
		height: '88rpx',
		borderRadius: '44rpx',
		fontWeight: 'bold',
		boxShadow: '0 4rpx 12rpx rgba(41, 121, 255, 0.4)',
		fontSize: '32rpx'
	};

	const loading = ref(false);
	const selectedCourses = ref([]);
	const selectedTaughtCourses = ref([]);
	const getCoursesList=async()=>{
		uni.showLoading({
			title: '正在加载课程列表...',
			mask: true
		});
		const res=await api.getCoursesList();
		const response=await api.getDegreeCourseList()
		uni.hideLoading();
		taughtCourses.value=res.data;
		allCourses.value=response.data;
	}
	const taughtCourses = ref([{
			courseId: '1',
			courseName: '高等数学',
			status: -1
		},
		{
			courseId: '2',
			courseName: '大学物理',
			status: 0
		},
		{
			courseId: '3',
			courseName: '程序设计',
			status: 1
		},
		{
			courseId: '4',
			courseName: '数据结构',
			status: -1
		},
		{
			courseId: '5',
			courseName: '操作系统',
			status: -1
		}
	]);
	const allCourses = ref([{
			courseId: '1',
			courseName: '高等数学',
			status: -1
		},
		
		{
			courseId: '3',
			courseName: '程序设计',
			status: 1
		},
		{
			courseId: '5',
			courseName: '操作系统',
			status: -1
		}
	]);
	const addTaughtCourse=(course)=>{
		if (selectedTaughtCourses.value.includes(course.teacherCourseMapId)) {
			selectedTaughtCourses.value = selectedTaughtCourses.value.filter(courseId => courseId!== course.teacherCourseMapId);
		} else {
			if (course.status===-1){
				selectedTaughtCourses.value.push(course.teacherCourseMapId);
			}
  		}
	}
	const addCourse=(course)=>{
		console.log(course)
		console.log(selectedCourses.value)
		if (selectedCourses.value.includes(course.courseId)) {
			selectedCourses.value = selectedCourses.value.filter(courseId => courseId !== course.courseId);
		} else {
				selectedCourses.value.push(course.courseId);
				console.log(selectedCourses.value)
  		}
	}

	const isAllSelected = computed(() => {
	if (currentTab.value === 'taught') {
		const selectableCourses = taughtCourses.value.filter(course => course.status === -1);
		return selectableCourses.length > 0 &&
		selectableCourses.every(course => selectedTaughtCourses.value.includes(course.teacherCourseMapId));
	} else {
		const selectableCourses = allCourses.value.filter(course => course.status === -1);
		return selectableCourses.length > 0 &&
		selectableCourses.every(course => selectedCourses.value.includes(course.courseId));
	}
});

	const canSubmit = computed(() =>(selectedTaughtCourses.value.length > 0 || selectedCourses.value.length > 0) && !loading.value
	);

	const getStatusText = (status) => {
		switch (status) {
			case -1:
				return '未选';
			case 0:
				return '审核中';
			case 1:
				return '已提交';
			default:
				return '';
		}
	};

	const getStatusClass = (status) => {
		switch (status) {
			case -1:
				return 'status-unselected';
			case 0:
				return 'status-pending';
			case 1:
				return 'status-submitted';
			default:
				return '';
		}
	};

	const handleSelectAll = (checked) => {
		if (loading.value) return;
		if (checked) {
			if (currentTab.value === 'taught')
			selectedTaughtCourses.value = taughtCourses.value
					.filter(course => course.status !== 1 && course.status!==0)
					.map(course => course.courseId);
			else {
				selectedCourses.value = allCourses.value
					.filter(course => course.status !== 1 && course.status!==0)
					.map(course => course.courseId);
			}
		} else {
			selectedTaughtCourses.value = [];
			selectedCourses.value = [];
		}
	};

	const handleCourseCheck = (checked, course) => {
		if (loading.value || course.status === 1) return;
		const index = selectedCourses.value.indexOf(course.courseId);
		if (checked && index === -1) {
			selectedCourses.value.push(course.courseId);
		} else if (!checked && index !== -1) {
			selectedCourses.value.splice(index, 1);
		}
	};

	const handleSubmit = async () => {
		if (!canSubmit.value) return;
		console.log(selectedCourses.value);
		uni.showModal({
			title: '确认提交',
			content: '是否确认提交所选课程？',
			success: async (res) => {
				if (res.confirm) {
					loading.value = true;
						const res=ref({
							code:2
						})
						const response=ref({
							code:2
						})
						if (selectedCourses.value.length>0) {
							res.value=await api.submitCourses(selectedCourses.value);
						}
						if (selectedTaughtCourses.value.length>0) {
							response.value=await api.submitTaughtCourses(selectedTaughtCourses.value);
						}
						if (res.value.code===200 ||response.value.code===200){
							uni.showToast({
								title: '提交成功',
								icon: 'success',
								duration: 2000
							});
							getCoursesList()
						}
						selectedCourses.value = [];
						selectedTaughtCourses.value = [];
						uni.showToast({
							title: '提交成功',
							icon: 'success'
						});
					
					
						loading.value = false;
					
				}
			}
		});
	};
</script>

<style scoped>
	page {
		height: 100%;
	}
.submitButton{
	/* background-color: #564668ef; */
	background: linear-gradient(135deg, #8763b6 0%, #b69dfa 100%);
	color:#fff;
	letter-spacing: 5px;
	border-radius: 12px;
	height: 100rpx;
	margin-bottom: 20rpx;
	width: 80%;
	font-size:16px;

}
	.container {
		display: flex;
		flex-direction: column;
		height: 100%;
		/* background: linear-gradient(135deg, #e8f5fb 0%, #f9e9ee 100%); */
		position: relative;
		/* background: linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%); 
    background: -webkit-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -moz-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -o-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -ms-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%); */
	/* global 94%+ browsers support */
	background: linear-gradient(147deg,#a28cd78e 0%,#f1ebff67 20.56%,#d0d4f867 50%,#f8f5ff67 100%); 
	}

	.header {
		padding: 32rpx;
		background-color: #ffffff00;
		flex-shrink: 0;
		display: flex;
		justify-content: space-between;
		align-items: center;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
		margin-bottom: 50rpx;
	}

.header-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.course-tabs {
  display: flex;
  padding: 20rpx 32rpx;
  background-color: #ffffff00;
  margin-bottom: 20rpx;
}

.tab-item {
  padding: 16rpx 32rpx;
  margin-right: 20rpx;
  font-size: 28rpx;
  color: #666;
  background-color: transparent;
  transition: all 0.3s;
  margin-left: 35px;
}

.tab-item.active {
  background-color: transparent;
  color: #564668;
  border-bottom:1.5px solid #564668;
}

	.back-btn {
		width: 40rpx;
		height: 40rpx;
		background-color: transparent;
		border:none;
		color:#333;
		position: relative;
		left: -185px;

	}

	.placeholder {
		width: 60rpx;
	}

	.title {
		font-size: 36rpx;
		font-weight: bold;
		text-align: center;
		color: #333333;
	}

	.course-list {
		flex: 1;
		overflow: auto;
		padding: 0 30rpx;
		position: relative;
		width: 80%;
		left: 0;
		right: 0;
		margin-left: auto;
		margin-right: auto;
	}

	.select-all {
		padding: 35rpx;
		background-color: #ffffff;
		border-radius: 12rpx;
		margin: 24rpx 0;
		display: flex;
		justify-content: space-between;
		align-items: center;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
		margin-bottom: 40rpx;
	}

	.selected-count {
		color: #4b5169;
		font-size: 28rpx;
		font-weight: bold;
	}

	.course-items {
		margin-bottom: 25rpx;
	}

	.course-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx 24rpx;
		background-color: hsl(0, 0%, 100%);
		border-radius: 10px;
		margin-bottom: 30rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
		transition: all 0.3s;
		position: relative;
		height: 40px;
		border:1px solid #b6a3d4b0;
	}

	.course-item:active {
		transform: scale(0.98);
	}

	.course-item-disabled {
		opacity: 0.6;
	}

	.course-left {
		display: flex;
		align-items: center;
		flex: 1;
	}

	.checkbox-wrap {
		display: flex;
		align-items: center;
	}

	.course-name {
		margin-left: 16rpx;
		font-size: 16px;
		color: #594b69;
		flex: 1;
		word-break: break-all;
		letter-spacing: 3px;
	}

	.status-tag {
		padding: 8rpx 20rpx;
		border-radius: 24rpx;
		font-size: 24rpx;
		font-weight: bold;
	}

	.status-unselected {
		background-color: #f0f0f0;
		color: #999999;
	}

	.status-pending {
		background-color: #fff7e6;
		color: #afb4b4;
	}

	.status-submitted {
		background-color: #f6ffed;
		color: #798f90;
	}

	.submit-wrap {
		padding: 32rpx;
		background-color: transparent;
		flex-shrink: 0;
	}

	.description-area {
		padding: 30rpx;
		background-color: #ffffff00;
		border-radius: 10px;
		position: relative;
		left: 5%;
	}

	.description {
		font-size: 23px;
		color: #0000006e;
		line-height: 1.5;
	}
::v-deep checkbox .uni-checkbox-input {
  width: 35rpx !important;
  height: 35rpx !important;
  border: 2px solid #9292af !important;
  border-radius: 50% !important;
}

::v-deep checkbox .uni-checkbox-input.uni-checkbox-input-checked::before {
  font-size: 25rpx; 
  color: #fff !important;
}
::v-deep checkbox .uni-checkbox-input.uni-checkbox-input-disabled {
  background-color: #F2F2F2 !important;
  border-color: #D1D1D1 !important;
}

::v-deep checkbox .uni-checkbox-input.uni-checkbox-input-checked {
  background-color: #92aeaf !important;
  border-color: #9a92af !important;
  position: relative;
}

::v-deep checkbox .uni-checkbox-input.uni-checkbox-input-checked::before {
  content: "" !important;
  width: 20rpx;
  height: 20rpx;
  border-radius: 50%;
  background-color: #fff;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
</style>