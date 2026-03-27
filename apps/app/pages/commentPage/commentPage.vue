<template>
	<view class="page-container">

		<!-- 添加顶部导航栏 -->
		<view class="header">
			<view class="back-btn" @click="goBack">
				<u-icon name="arrow-left" size="20" color="#333"></u-icon>
			</view>
			<text class="page-title"></text>
			<view class="placeholder"></view>
		</view>

		<view class="tab-container">
			<u-tabs :list="tabsList" :current="current" @click="onClickTab" :is-scroll="false"
				activeStyle="color: #7a7a7a;font-weight:bold;" inactiveStyle="color: #606266;"
				itemStyle="padding-left: 15px; padding-right: 15px; height: 34px;" lineColor="#564668"
				:lineWidth="20"></u-tabs>
		</view>

		<scroll-view class="list-container" scroll-y>
			<view v-for="(item, index) in filteredList" :key="index" class="evaluation-card">
				<view class="card-header">
					<view class="teacher-info">
						<text class="teacher-name">{{ item.teacherName }}</text>
						<text class="course-name">{{ item.courseName }}</text>
					</view>
					<view :class="['status-tag', getStatusClass(item.status)]">
						{{ getStatusText(item.status) }}
					</view>
				</view>

				<view class="card-content">
					<view v-if="item.status !== 0" class="rating-row">
						<text class="label">评分：</text><text style="color:#7a7a7a">{{ item.rating }}</text>
					</view>

					<view v-if="item.status !== 0" class="comment-row">
						<text class="label">评价：</text>
						<text class="comment">{{ item.comment }}</text>
					</view>

					<view v-if="item.status !== 0" class="time-row">
						<text class="create-time">提交时间：{{ item.createTime }}</text>
					</view>
				</view>

				<view class="card-footer">
					<up-button v-if="item.status === 0" class="commentButton"
						@click="openEvaluationDialog(item, false)">
						立即评价
					</up-button>
					<up-button v-if="item.status === 1" @click="openEvaluationDialog(item, true)"
						 class="commentButton">
						修改评价
					</up-button>
				</view>
			</view>
		</scroll-view>

		<u-popup :show="showPopup" mode="center" @close="closeDialog">
			<view class="dialog-content">
				<view class="dialog-title">
					{{ currentItem ? (isEdit ? '修改评价' : '教师评价') : '' }}
				</view>
				<view class="rating-section">
					<text class="rating-label">评分：</text>
					<view class="rating-stars">
						<u-rate 
							v-model="tempRating"
							:count="5"
							active-color="#564668"
							inactive-color="#b2b2b2"
							gutter="20"
						></u-rate>
					</view>
				</view>
				<view class="comment-section">
					<textarea v-model="tempComment" class="comment-input" placeholder="请输入评价内容" maxlength="200" />
					<text class="word-count">{{ tempComment.length }}/200</text>
				</view>
				<view class="dialog-footer">
					<u-button class="cancelButton"  @click="closeDialog" >取消</u-button>
					<u-button   @click="submitEvaluation"
					class="submitButton"
						>提交</u-button>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script setup>
import {
	ref,
	computed,
	onMounted
} from 'vue';
import api from '@/api/api';

const goBack = () => {
	uni.navigateBack();
};
const getPendingCount = () => {
	return evaluationList.value.filter(item => item.status === 0).length;
};

// 添加弹窗按钮样式
const dialogBtnStyle = {
    borderRadius: '8rpx',
    fontWeight: 'bold',
    minWidth: '120rpx'
};

const dialogPrimaryBtnStyle = {
    borderRadius: '8rpx',
    fontWeight: 'bold',
    boxShadow: '0 2rpx 8rpx rgba(41, 121, 255, 0.3)',
    minWidth: '120rpx'
};

// 添加按钮样式
const primaryBtnStyle = {
	borderRadius: '8rpx',
	fontWeight: 'bold',
	boxShadow: '0 4rpx 12rpx rgba(41, 121, 255, 0.4)'
};

const cardPrimaryBtnStyle = {
	borderRadius: '8rpx',
	fontWeight: 'bold',
	boxShadow: '0 2rpx 8rpx rgba(41, 121, 255, 0.3)'
};

const cardSecondaryBtnStyle = {
	borderRadius: '8rpx',
	fontWeight: 'bold',
	boxShadow: '0 2rpx 8rpx rgba(102, 102, 102, 0.2)',
	border: 'none'
};

const tabsList = [
	{ name: '全部' },
	{ name: '未评价' },
	{ name: '已完成' },
	{ name: '已超时' }
];
const items = ['全部', '未评价', '已完成', '已超时'];
const current = ref(0);
const showPopup = ref(false);
const currentItem = ref(null);
const isEdit = ref(false);
const tempRating = ref(0);
const tempComment = ref('');
const getEvaluationList=async()=>{
	const data={
		page:1,
		size:20
	}
	const res=await api.getEvaluationList(data);
	evaluationList.value=evaluationList.value;
}
const evaluationList = ref([{
	feedbackId: 1,
	studentId: 2,
	studentName: 'AAAAAAA',
	courseId: 1,
	teacherId: 1,
	teacherName: '张老师',
	courseName: '高等数学',
	status: 0,
	rating: 0,
	comment: '',
	createTime: ''
},
{
	feedbackId: 1,
	studentId: 2,
	studentName: 'AAAAAAA',
	courseId: 1,
	teacherId: 1,
	teacherName: '李老师',
	courseName: '大学物理',
	status: 1,
	rating: 4,
	comment: '老师讲课非常认真负责，课程内容充实',
	createTime: '2023-12-01 14:30'
},
{
	feedbackId: 1,
	studentId: 2,
	studentName: 'AAAAAAA',
	courseId: 1,
	teacherId: 1,
	teacherName: '王老师',
	courseName: '线性代数',
	status: 2,
	rating: 0,
	comment: '',
	createTime: ''
}
]);

// 打开第一个待评价项目
const openFirstPendingEvaluation = () => {
	const pendingItem = evaluationList.value.find(item => item.status === 0);
	if (pendingItem) {
		openEvaluationDialog(pendingItem, false);
	} else {
		uni.showToast({
			title: '没有待评价的项目',
			icon: 'none'
		});
	}
};

const filteredList = computed(() => {
	if (current.value === 0) return evaluationList.value;
	return evaluationList.value.filter(item => item.status === current.value - 1);
});

const getStatusText = (status) => {
	const statusMap = {
		0: '未评价',
		1: '已完成',
		2: '已超时'
	};
	return statusMap[status];
};

const getStatusClass = (status) => {
	const statusMap = {
		0: 'pending',
		1: 'completed',
		2: 'timeout'
	};
	return statusMap[status];
};

// 修改 onClickTab 方法适配 u-tabs
const onClickTab = (item) => {
	current.value = item.index;
};

const openEvaluationDialog = (item, edit) => {
	currentItem.value = item;
	isEdit.value = edit;
	tempRating.value = edit ? item.rating : 0;
	console.log(item.rating)
	tempComment.value = edit ? item.comment : '';
	showPopup.value = true;
};

const closeDialog = () => {
	showPopup.value = false;
	currentItem.value = null;
	tempRating.value = 0;
	tempComment.value = '';
};

const selectRating = (rating) => {
	tempRating.value = rating;
};

const submitEvaluation = async () => {
	if (!tempRating.value) {
		uni.showToast({
			title: '请选择评分',
			icon: 'none'
		});
		return;
	}
	if (!tempComment.value.trim()) {
		uni.showToast({
			title: '请输入评价内容',
			icon: 'none'
		});
		return;
	}

	if (currentItem.value) {
		const index = evaluationList.value.findIndex(item =>
			item.teacherName === currentItem.value?.teacherName &&
			item.courseName === currentItem.value?.courseName
		);

		if (index !== -1) {
			evaluationList.value[index] = {
				...evaluationList.value[index],
				status: 1,
				rating: tempRating.value,
				comment: tempComment.value,
				createTime: new Date().toLocaleString()
			};
			const list=[]
			const data = {
				feedbackId: currentItem.value.feedbackId,
				rating: tempRating.value,
				comment: tempComment.value,
			}
			list.push(data)
			const response = await api.submitComment(list)
			if (response.data.code === 200) {
				uni.showToast({
					title: '提交成功',
					icon: 'success'
				});
				closeDialog();
			} else {
				uni.showToast({
					title: response.msg,
					icon: 'error'
				});
				closeDialog();
			}
		}
	} else closeDialog();
};
onMounted(() => {
	getEvaluationList();
});
</script>

<style>
page {
	height: 100% !important;
	width: 100%;
}
.submitButton{
	background-color: #8c8aa5 !important;
	border:none !important;
	font-weight: 600 !important;
	height: 30px !important;
	width:100px !important;
	color:#ffffff !important;
}
.cancelButton{
	border:1px solid #564668 !important;
	height: 30px !important;
	width:100px !important;
	color:#827f7f !important;

}
.page-container {
	display: flex;
	flex-direction: column;
	min-height: 100vh !important;
	/* 使用最小高度确保内容能够撑开 */
	background-color: transparent;
}

.list-container {
	position: relative;
	top:20px;
	flex: 1;
	padding: 20rpx;
	overflow: auto;
	width: 100%;
	box-sizing: border-box;
	min-height:100vh ;
	
}

.evaluation-card {
	background: linear-gradient(135deg, #dccafc3d 0%, #dcd8ff48 100%);
	border-radius: 20rpx;
	padding: 30rpx;
	margin-bottom: 40rpx;
	width: 95%;
	box-sizing: border-box;
	box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	transition: all 0.3s;
	border:1px solid #56466846;
	right: 0;
	left: 0;
	margin-right: auto;
	margin-left: auto;
}

.card-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 20rpx;
	height: 70rpx;

}

.teacher-info {
	display: flex;
	flex-direction: column;
}

.teacher-name {
	font-size: 32rpx;
	font-weight: bold;
	color: #666380;
	margin-bottom: 8rpx;
}

.course-name {
	font-size: 28rpx;
	color: #a09f9f;
}

.status-tag {
	padding: 8rpx 20rpx;
	border-radius: 24rpx;
	font-size: 24rpx;
}

.pending {
	background-color: #e3f2fd91;
	color: #464968;
}

.completed {
	background-color: #e8f5e9;
	color: #564668;
}

.timeout {
	background-color: #ffebee;
	color: #564668;
}

.card-content {
	border-top: 1px solid #eee;
	padding-top: 20rpx;
}

.rating-row,
.comment-row,
.time-row {
	display: flex;
	margin-bottom: 16rpx;
}

.label {
	font-size: 28rpx;
	font-weight: bold;
	color: #564668;
	width: 100rpx;
	flex-shrink: 0;
}

/* 美化评分星星 */
.stars {
	display: flex;
	gap: 12rpx;
}

.comment {
	font-size: 28rpx;
	color: #7a7a7a;
	flex: 1;
}

.create-time {
	font-size: 24rpx;
	color: #999;
}

.card-footer {
	display: flex;
	justify-content: flex-end;
	margin-top: 30rpx;
	gap: 20rpx;
}

.dialog-content {
	width: 600rpx;
	padding: 40rpx;
	border-radius: 16rpx;
	background-color: #fff;
}

.dialog-title {
	font-size: 36rpx;
	font-weight: bold;
	text-align: center;
	margin-bottom: 40rpx;
	color: #333;
}

.rating-section {
	display: flex;
	align-items: center;
	margin-bottom: 30rpx;
}

.rating-label {
	font-size: 28rpx;
	color: #333;
	margin-right: 20rpx;
}

.rating-stars {
	display: flex;
	gap: 16rpx;
}

.star-item {
	cursor: pointer;
}
.commentButton{
	width: 70% !important;
	height: 88rpx;
	font-size: 32rpx;
	font-weight: bold;
	color: #564668 !important;
	border:1px solid #564668 !important;
	border-radius: 40rpx !important;
	display: flex;
	letter-spacing: 10px;
	background-color: transparent !important;
}
.comment-section {
	position: relative;
	margin-bottom: 30rpx;
}

.comment-input {
	width: 100%;
	height: 200rpx;
	padding: 20rpx;
	border: 1px solid #ddd;
	border-radius: 8rpx;
	font-size: 28rpx;
	box-sizing: border-box;
}

.word-count {
	position: absolute;
	right: 20rpx;
	bottom: 20rpx;
	font-size: 24rpx;
	color: #999;
}

.dialog-footer {
	display: flex;
	justify-content: flex-end;
	gap: 20rpx;
}
.header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 20rpx 30rpx;
	background-color: transparent;
	border-bottom: 1px solid #eee;
}

.back-btn {
	width: 60rpx;
	height: 70rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.page-title {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
}

.placeholder {
	width: 60rpx;
}

.action-btn {
	padding: 30rpx;
	background-color: #fff;
	margin-bottom: 20rpx;
	box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}
</style>