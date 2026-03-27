<template>
	<view class="message-page">
		<view class="background"></view>
		<scroll-view class="message-list glass-effect" scroll-y @scrolltolower="loadMore" refresher-enabled
		:refresher-triggered="isRefreshing" @refresherrefresh="onRefresh">
      <view v-if="messageData.length === 0" class="empty-message">
        <u-empty text="暂无消息" mode="message"></u-empty>
      </view>
      <view v-else>
		<span class="title">通知</span>
        <view class="message-item" v-for="item in messageData" :key="item.messageId" @click="navigateToDetail(item.messageId)">
    <view class="content">
      <view class="header">
        <view class="avatar-container">
          <up-icon name="bell-fill" class="avatar" color="#ffffff" size=35px ></up-icon>
        </view>
        <view class="text-container">
          <text class="username">{{ item.sendName }}</text>
          <text class="preview">{{ item.messageTitle }}</text>
        </view>
        <text class="time">{{ item.createTime }}</text>
      </view>
    </view>
    <u-badge v-if="item.status === 0" :isDot="true" type="error" class="badge" style="top:-18px;position:relative"></u-badge>
  </view>
      </view>

      <view class="loading-status">
        <template v-if="isLoading">
          <u-loading-icon mode="circle" color="#2979ff"></u-loading-icon>
          <text class="loading-text">加载中...</text>
        </template>
        <text v-else-if="hasNoMore" class="no-more">已经到底啦</text>
      </view>
    </scroll-view>
    
  </view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
import api from '@/api/api.js'
	const isLoading = ref(false);
	const hasNoMore = ref(false);
	const isRefreshing = ref(false);
	const page = ref(1);
	const currentPage=ref(1)
const currentMessage = ref({});
	// 模拟消息数据
	const messageData = ref([
		{messageId: 14,sendName: "admin",receiveName: "azlml",messageTitle: "新学期课表已生成，快去查看吧！",messageContent: "",status: 1},
		{messageId: 14,sendName: "admin",receiveName: "azlml",messageTitle: "新学期课表已生成，快去查看吧！",messageContent: "",status: 0}
	])

	// 初始化加载数据
	const initMessages = async() => {
		console.log("initMessages")
		const data={
			page:currentPage.value,
			size:20
		}
		const res=await api.getUserMessageList(data)
		console.log(res.data)
		if (res.data.code==200){
			messageData.value=res.data.data.records
			console.log(messageData.value)
		}
	};

	// 加载更多数据
	const loadMore = async () => {
		if (isLoading.value || hasNoMore.value) return;

		isLoading.value = true;
		currentPage.value=currentPage.value+1
		const data={
			page:currentPage.value,
			size:20
		}
		const res = await api.getUserMessageList(data);

		const newMessages = res.data.records;
		if (newMessages.length === 0) {
			hasNoMore.value = true;
		} else {
			messages.value.push(...newMessages);
			page.value = nextPage;
		}

		isLoading.value = false;
	};

	// 下拉刷新
	const onRefresh = async () => {
		isRefreshing.value = true;
		await new Promise(resolve => setTimeout(resolve, 1000));
		page.value = 1;
		hasNoMore.value = false;
		initMessages();
		isRefreshing.value = false;
	};

	// 跳转到详情页
	const navigateToDetail = (id) => {
		console.log(id)
		uni.navigateTo({
			url: `/pages/messageDetail/messageDetail?messageId=${id}`,
		});
};
	// 初始化
	initMessages();
</script>

<style scoped>
.message-page {
height: 98vh;
display: flex;
flex-direction: column;
position: relative;
overflow: hidden;
/* background: linear-gradient(164deg,#b99eec 0%,#c5c6fcda 33.37%,#FFFFFF 90%); 
background: -webkit-linear-gradient(164deg,#BE8CD7 0%,#F7FCC5 43.37%,#FFFFFF 100%);
background: -moz-linear-gradient(164deg,#BE8CD7 0%,#F7FCC5 43.37%,#FFFFFF 100%);
background: -o-linear-gradient(164deg,#BE8CD7 0%,#F7FCC5 43.37%,#FFFFFF 100%);
background: -ms-linear-gradient(164deg,#BE8CD7 0%,#F7FCC5 43.37%,#FFFFFF 100%); */
background: linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%); 
    background: -webkit-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -moz-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -o-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -ms-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
}

.background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:#ffffff6e;
  z-index: 0;
}

.glass-effect {
 /*  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px); */
  border: 1px solid rgba(255, 255, 255, 0.055);
 /*  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37); */
}

.message-list {
  flex: 1;
  overflow: auto;
  padding: 10rpx;
  gap: 20px;
  position: relative;
  z-index: 1;
  border-radius: 50px 50px 0 0;
  margin: 10px;
  top: 30px;
  background-color: #ffffff46;
  width: 97%;
  right: 10px;
  min-height:90vh;
  -webkit-backdrop-filter: blur(5px); 
}
.message-item {
	position: relative;
	top: 60px;
  display: flex;
  align-items: center;
  padding: 10px;
  border-bottom: 2px solid rgba(179, 179, 179, 0.164);
  position: relative;
  height: 45px;
  background: rgba(255, 255, 255, 0.226); 
  /* background-color: transparent; */
  -webkit-backdrop-filter: blur(5px); 
  margin-bottom: 10px;
  transition: all 0.3s ease;
  width: 94%;
}
.title {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 10px;
  position: relative;
  top: 30px;
  left: 20px;
  background: linear-gradient(to right, #662f8088, #8058c0b7, #93b1e4);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  letter-spacing: 10px;
}

.message-item:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}



.text-container {
  position: relative;
}
	.content {
		flex: 1;
		overflow: hidden;
		z-index: 10;
		position: relative;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 5rpx;
	}
.avatar-container {
  display: flex;
  justify-content: center;
  align-items: center;
  /* background-color: #a790bd; */
  height: 90rpx;
  width: 90rpx;
  border-radius: 100%;
  position: relative;
  top:0px;
  left: 40rpx;

  background: linear-gradient(164deg,#BE8CD7 0%,#A89FEE 100%); 
background: -webkit-linear-gradient(164deg,#BE8CD7 0%,#A89FEE 100%);
background: -moz-linear-gradient(164deg,#BE8CD7 0%,#A89FEE 100%);
background: -o-linear-gradient(164deg,#BE8CD7 0%,#A89FEE 100%);
background: -ms-linear-gradient(164deg,#BE8CD7 0%,#A89FEE 100%);
}
.avatar {
  display: flex;
  justify-content: center;
  align-items: center;
}
	.username {
		font-size: 17px;
		color: #000000;
		font-weight: 500;
		z-index: 10;
		top:-5px;
		position: relative;
		font-weight:bold;
		left: -30rpx;
	}

	.preview {
		font-size: 12px;
		color: #666666;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		overflow: hidden;
		z-index: 10;
		position: relative;
		font-weight:light;
		left: -30rpx;
	}


	.unread-dot {
		width: 16rpx;
		height: 16rpx;
		background-color: #FF0000;
		border-radius: 8rpx;
		position: absolute;
		right: 30rpx;
		top: 30rpx;
	}

	.loading-status {
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 30rpx 0;
	}

	.loading-text {
		font-size: 28rpx;
		color: #999999;
		margin-left: 10rpx;
	}

	.no-more {
		font-size: 28rpx;
		color: #999999;
		text-align: center;
		padding: 20rpx 0;
	}
	.empty-message {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300rpx;
}

.message-detail {
  width: 600rpx;
  background-color: #fff;
  border-radius: 10rpx;
  overflow: hidden;
}

.detail-header {
  padding: 30rpx;
  font-size: 32rpx;
  font-weight: bold;
  text-align: center;
  border-bottom: 1px solid #eee;
}

.detail-content {
  padding: 30rpx;
}

.detail-item {
  margin-bottom: 20rpx;
}

.detail-item .label {
  color: #666;
  margin-right: 10rpx;
}

.detail-footer {
  padding: 20rpx;
  text-align: center;
  border-top: 1px solid #eee;
}

.time {
  font-size: 24rpx;
  color: #999;
}
</style>