<template>
    <view class="container">
      <view class="function-list">
        <view class="function-item" @click="navigateToLeave">
          <view class="icon-wrapper">
            <u-icon name="file-text" size="28" color="#92aeaf"></u-icon>
          </view>
          <text class="function-text">请假申请</text>
          <u-icon name="arrow-right" size="20" color="#999"></u-icon>
        </view>
        
        <view class="function-item" @click="navigateToRoom">
          <view class="icon-wrapper">
            <u-icon name="home" size="28" color="#92aeaf"></u-icon>
          </view>
          <text class="function-text">教室预约</text>
          <u-icon name="arrow-right" size="20" color="#999"></u-icon>
        </view>
        
        <view class="function-item" @click="navigateToCourse">
          <view class="icon-wrapper">
            <u-icon name="calendar" size="28" color="#92aeaf"></u-icon>
          </view>
          <text class="function-text">选课系统</text>
          <u-icon name="arrow-right" size="20" color="#999"></u-icon>
        </view>
      </view>
    </view>
  </template>

<script setup>

const navigateToLeave=()=>{
      uni.navigateTo({
        url: '/pages/teacherLeavingPage/teacherLeaving'
      })
    }
const navigateToRoom=()=>{
      uni.navigateTo({
        url: '/pages/selectClassroom/selectClassroom'
      })
 }
const navigateToCourse=()=>{
      uni.navigateTo({
        url: '/pages/selectCourse/selectCourse'
      })
    }
</script>

<style scoped>
.container {
  padding: 20rpx;
  background-color: #ffffff8a;
  height: 100vh;
}

.function-list {
  margin-top: 30px;
  background-color: transparent;
  border-radius: 20rpx;
  overflow: hidden;
}

.function-item {
  display: flex;
  align-items: center;
  padding: 30rpx 20rpx;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;
  position: relative;
  margin-top: 15px;
  background-color: #ffffff;
  border-radius: 10px;
}

.function-item:last-child {
  border-bottom: none;
}

.icon-wrapper {
  width: 80rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.function-text {
  flex: 1;
  font-size: 28rpx;
  color: #333;
  margin-left: 20rpx;
}
</style>
