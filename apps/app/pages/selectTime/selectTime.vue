<template>
	<view class="container">
		<!-- 头部说明区域 -->
		<view class="header">
			<text class="title">课程时间偏好设置</text>
			<text class="description">请选择您期望的授课时间段（最多4个），绿色表示偏好时段</text>
		</view>
		<!-- 快捷选择区域 -->
		<view class="quick-select">
			<u-button size="mini" @click="handleQuickSelect('allDay')" :customStyle="btnStyle">全天可用</u-button>
			<u-button size="mini" @click="handleQuickSelect('morning')" :customStyle="btnStyle">上午偏好</u-button>
			<u-button size="mini" @click="handleQuickSelect('afternoon')" :customStyle="btnStyle">下午偏好</u-button>
			<u-button size="mini" @click="handleQuickSelect('clear')" :customStyle="btnStyle">清空选择</u-button>
		</view>
		<!-- 时间表格区域 -->
		<scroll-view class="timetable-container" :scroll-y="true">
			<view class="timetable">
				<!-- 表头 -->
				<view class="table-header">
					<view class="time-column">时间段</view>
					<view class="day-column" v-for="day in weekDays" :key="day">{{ day }}</view>
				</view>
				<!-- 时间格子 -->
				<view class="table-content">
					<view class="time-row" v-for="(time, timeIndex) in timeSlots" :key="timeIndex">
						<view class="time-label">{{ time }}</view>
						<view v-for="(day, dayIndex) in 7" :key="dayIndex" class="time-cell"
							:class="getCellClass(timeIndex, dayIndex)" @click="toggleTimeSlot(timeIndex, dayIndex)">
						</view>
					</view>
				</view>
			</view>
		</scroll-view>
		<!-- 底部提交区域 -->
		<view class="footer">
			<view class="selected-info">
				<text>已选择 {{ selectedCount }} 个时间段</text>
			</view>
			<view class="button-group">
				<u-button size="mini" type="primary" @click="handleSubmit" :customStyle="submitBtnStyle">提交偏好</u-button>
			</view>
		</view>
	</view>
</template>
<script setup>
import api from '@/api/api';
import {
	ref,
	computed
} from 'vue';

// 添加按钮样式
const btnStyle = {
	margin: '0 10rpx',
	fontSize: '24rpx',
	height: '60rpx'
};

const submitBtnStyle = {
	width: '200rpx',
	borderRadius: '8rpx',
	fontWeight: 'bold',
	boxShadow: '0 4rpx 12rpx rgba(41, 121, 255, 0.4)'
};


const weekDays = ['周一', '周二', '周三', '周四', '周五'];
const timeSlots = [
	'8:00-9:40',
	'10:00-11:40',
	'14:00-15:40',
	'16:00-17:40',
	'19:00-20:40'
];

// 时间段选择状态矩阵
const timeMatrix = ref(Array(timeSlots.length).fill(null).map(() => Array(5).fill(0))); // 只考虑周一到周五
const selectedSlots = ref([]);

// 计算已选择的时间段数量
const selectedCount = computed(() => {
	return timeMatrix.value.flat().filter(value => value === 1).length;
});

// 获取单元格的样式类
const getCellClass = (timeIndex, dayIndex) => {
	const status = timeMatrix.value[timeIndex][dayIndex];
	return {
		'cell-preferred': status === 1,
		'cell-available': status === 0
	};
};

// 切换时间段状态
const toggleTimeSlot = (timeIndex, dayIndex) => {
	if (timeMatrix.value[timeIndex][dayIndex] === 1) {
		// 取消选择
		timeMatrix.value[timeIndex][dayIndex] = 0;
		const code = `${dayIndex + 1}${timeIndex + 1}`;
		selectedSlots.value = selectedSlots.value.filter(slot => slot !== code);
	} else if (selectedSlots.value.length < 4) {
		// 新增选择
		timeMatrix.value[timeIndex][dayIndex] = 1;
		const code = `${dayIndex + 1}${timeIndex + 1}`;
		selectedSlots.value.push(code);
	}
};

// 快捷选择处理
const handleQuickSelect = (type) => {
	const newMatrix = timeMatrix.value.map(row => [...row]);
	switch (type) {
		case 'allDay':
			selectedSlots.value = ['11', '12', '13', '14'];
			for (let i = 0; i < 4; i++) {
				newMatrix[i][0] = 1;
			}
			break;
		case 'morning':
			selectedSlots.value = ['11', '12'];
			for (let i = 0; i < 2; i++) {
				newMatrix[i][0] = 1;
			}
			break;
		case 'afternoon':
			selectedSlots.value = ['13', '14'];
			for (let i = 2; i < 4; i++) {
				newMatrix[i][0] = 1;
			}
			break;
		case 'clear':
			for (let i = 0; i < timeSlots.length; i++) {
				for (let j = 0; j < 7; j++) {
					newMatrix[i][j] = 0;
				}
			}
			break;
	}
	timeMatrix.value = newMatrix;
};

const handleSubmit = async () => {
	if (selectedSlots.value.length === 0) {
		uni.showToast({
			title: '请至少选择一个时间段',
			icon: 'none'
		});
		return;
	}

	console.log(selectedSlots.value);
	const response = await api.submitTime(selectedSlots.value)
	if (response.code === 200) {
		
		uni.showToast({
			title: '提交成功',
			icon: 'success'
		});
		uni.navigateTo({
			url: '/pages/homePage/homePage'
		});
	} else {
		uni.showToast({
			title: response.msg,
			icon: 'error'
		});
	}
	console.log('Selected slots:', selectedSlots.value);
};
</script>
<style>
page {
	height: 100%;
}

.container {
	height: 100%;
	display: flex;
	flex-direction: column;
	background-color: #f5f5f5;
}

.header {
	padding: 30rpx;
	background-color: #ffffff;
	position: relative;
}

.title {
	font-size: 18px;
	font-weight: bold;
	color: #333333;
	margin-bottom: 16rpx;
	display: block;
}

.description {
	font-size: 14px;
	color: #666666;
	display: block;
}

.history-btn {
	position: absolute;
	right: 30rpx;
	top: 30rpx;
	display: flex;
	align-items: center;
	font-size: 14px;
	color: #666666;
}

.quick-select {
	padding: 20rpx 30rpx;
	display: flex;
	gap: 20rpx;
	background-color: #ffffff;
	margin-top: 20rpx;
}

.timetable-container {
	flex: 1;
	overflow: auto;
	padding: 20rpx 30rpx;
}

.timetable {
	background-color: #ffffff;
	border-radius: 12rpx;
	overflow: hidden;
}

.table-header {
	display: flex;
	background-color: #f8f8f8;
}

.time-column {
	width: 160rpx;
	padding: 20rpx;
	text-align: center;
	font-size: 14px;
	color: #333333;
	border-right: 1px solid #eeeeee;
}

.day-column {
	flex: 1;
	padding: 20rpx;
	text-align: center;
	font-size: 14px;
	color: #333333;
	border-right: 1px solid #eeeeee;
}

.time-row {
	display: flex;
	border-bottom: 1px solid #eeeeee;
}

.time-label {
	width: 160rpx;
	padding: 20rpx;
	text-align: center;
	font-size: 14px;
	color: #666666;
	border-right: 1px solid #eeeeee;
}

.time-cell {
	flex: 1;
	height: 100rpx;
	border-right: 1px solid #eeeeee;
}

.cell-available {
	background-color: #ffffff;
}

.cell-preferred {
	background-color: #e8f5e9;
}

.footer {
	padding: 30rpx;
	background-color: #ffffff;
	border-top: 1px solid #eeeeee;
}

.selected-info {
	text-align: center;
	margin-bottom: 20rpx;
	font-size: 14px;
	color: #666666;
}

.button-group {
	display: flex;
	gap: 20rpx;
	justify-content: center;
}
</style>