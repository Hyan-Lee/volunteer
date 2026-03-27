
<template>
    <view class="chat-container">
      <view class="header">
        <up-icon name="arrow-left" size="25" color="#333335" @click="goBack" style="position:relative;
		top:10px;left:5px"></up-icon>
        <uni-icons type="more-filled" size="24" color="#333333"></uni-icons>
      </view> 
      <scroll-view class="chat-content" scroll-y>
        <view class="message-item left">
          <view class="avatar-container">
          <up-icon name="bell-fill" class="avatar" color="#ffffff" size=30px ></up-icon>
        </view>
          <view class="message-content">
            <view class="bubble">
              <text class="message-text">{{message.messageTitle}}：{{message.messageContent}}</text>
            </view>
          </view>
        </view>
      </scroll-view>

      <view class="input-area">
        <view class="input-container">
          <input class="input-box" type="text" placeholder="请输入消息..." confirm-type="send" v-model="inputMessage" style="height:30px"/>
          <up-icon name="arrow-upward" class="avatar" :color="inputMessage ? '#007AFF' : '#666666'"  size=23px ></up-icon>
        </view>
      </view>
    </view>
  </template>
<script setup>
import { ref,onMounted } from 'vue';
import api from '@/api/api.js'
const inputMessage=ref()
const goBack = () => {
  uni.navigateTo({
  url: '/pages/teacherHomePage/teacherHomePage?tab=2'
})
};
const message= ref({messageContent:''})
const props = defineProps({
  messageId: {
    type: Number,
    required: true
  }
});
const getMessage=async(id)=>{
    console.log(id)
    const res=await api.getMessage(id)
    message.value=res.data.data
    console.log(message.value)
}

onMounted(() => {
  if (props.messageId) {
    getMessage(props.messageId);
  }
});
</script>
  
  <style scoped>
  page {
    height: 100%;
  }
  
  .chat-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    background-color: #F5F5F5;
  }
  
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 30rpx;
    background-color: #FFFFFF;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    flex-shrink: 0;
  }
  
  .header-title {
    font-size: 16px;
    font-weight: 500;
    color: #333333;
  }
  
  .chat-content {
    flex: 1;
    padding: 30rpx;
    overflow: auto;
    background-color: #ffffff;
  }
  
  .message-item {
    display: flex;
    margin-bottom: 40rpx;
  }
  
  .message-item.left {
    justify-content: flex-start;
  }
  
  .message-item.right {
    justify-content: flex-end;
  }
  
  .avatar-container {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #92aeaf;
  height: 42px;
  width: 42px;
  border-radius: 100%;
  position: relative;
  top:15px;
  left: 0px;
}
.avatar {
  display: flex;
  justify-content: center;
  align-items: center;
}
  
  .message-content {
    margin: 0 20rpx;
    max-width: 460rpx;
  }
  
  .username {
    font-size: 12px;
    color: #999999;
    margin-bottom: 8rpx;
    display: block;
  }
  
  .bubble {
    padding: 20rpx 24rpx;
    max-width: 100%;
    position: relative;
    top:0px;
  }
  
  .left .bubble {
    background-color: #dadada;
    border-radius:  20px 20px 20px 0px;
  }
  
  .right .bubble {
    background-color: #007AFF;
  }
  
  .message-text {
    font-size: 14px;
    line-height: 1.4;
  }
  
  .left .message-text {
    color: #333333;
  }
  
  .right .message-text {
    color: #FFFFFF;
  }
  
  .time {
    font-size: 12px;
    color: #999999;
    margin-top: 8rpx;
    display: block;
  }
  
  .input-area {
    padding: 20rpx 30rpx;
    background-color: #FFFFFF;
    box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
    flex-shrink: 0;
  }
  
  .input-container {
    display: flex;
    align-items: center;
    background-color: #F5F5F5;
    border-radius: 36rpx;
    padding: 16rpx 24rpx;
  }
  
  .input-box {
    flex: 1;
    margin: 0 20rpx;
    font-size: 14px;
    color: #333333;
  }
  
  .input-box::placeholder {
    color: #999999;
  }
  </style>
  
  