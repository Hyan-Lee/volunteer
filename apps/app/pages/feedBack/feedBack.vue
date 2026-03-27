<template>
  <view class="feedback-container">
    <!-- 顶部标题栏 -->
    <view class="header">
      <text class="title">意见反馈</text>
    </view>
    
    <!-- 反馈内容输入区 -->
    <view class="feedback-content">
      <textarea
        v-model="feedbackText"
        placeholder="请详细描述您的问题或建议..."
        class="feedback-input"
        maxlength="500"
      />
      <text class="word-count">{{feedbackText.length}}/500</text>
      
      <!-- 图片上传区域 -->
      <view class="upload-section">
        <view class="upload-title">添加图片（选填，最多3张）</view>
        <view class="image-list">
          <view v-for="(img, index) in images" :key="index" class="image-item">
            <image :src="img" mode="aspectFill" />
            <text class="delete-btn" @click="deleteImage(index)">×</text>
          </view>
          <view v-if="images.length < 3" class="upload-btn" @click="chooseImage">
            <text class="iconfont icon-add">+</text>
          </view>
        </view>
      </view>
      
      <!-- 联系方式 -->
      <input
        v-model="contact"
        placeholder="请留下您的联系方式（选填）"
        class="contact-input"
      />
    </view>
    
    <!-- 提交按钮 -->
    <button class="submit-btn" @click="submitFeedback">提交反馈</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 反馈文本
const feedbackText = ref('')
// 上传的图片列表
const images = ref([])
// 联系方式
const contact = ref('')

// 选择图片
const chooseImage = () => {
  uni.chooseImage({
    count: 3 - images.value.length,
    success: (res) => {
      images.value = [...images.value, ...res.tempFilePaths]
    }
  })
}

// 删除图片
const deleteImage = (index) => {
  images.value.splice(index, 1)
}

// 提交反馈
const submitFeedback = () => {
  if (!feedbackText.value.trim()) {
    uni.showToast({
      title: '请输入反馈内容',
      icon: 'none'
    })
    return
  }
  
  // TODO: 实现提交逻辑
  uni.showLoading({
    title: '提交中...'
  })
  
  // 模拟提交
  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({
      title: '提交成功',
      icon: 'success'
    })
    // 清空表单
    feedbackText.value = ''
    images.value = []
    contact.value = ''
  }, 1500)
}
</script>

<style lang="scss" scoped>
.feedback-container {
  min-height: 100vh;
  background-color: #f8f8f8;
  padding: 20rpx;
}

.header {
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #6c5ce7;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  
  .title {
    color: #fff;
    font-size: 32rpx;
    font-weight: 500;
  }
}

.feedback-content {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 40rpx;
  
  .feedback-input {
    width: 100%;
    height: 300rpx;
    padding: 20rpx;
    background-color: #f8f8f8;
    border-radius: 12rpx;
    font-size: 28rpx;
  }
  
  .word-count {
    text-align: right;
    font-size: 24rpx;
    color: #999;
    margin: 10rpx 0 30rpx;
  }
}

.upload-section {
  margin-bottom: 30rpx;
  
  .upload-title {
    font-size: 28rpx;
    color: #333;
    margin-bottom: 20rpx;
  }
  
  .image-list {
    display: flex;
    flex-wrap: wrap;
    gap: 20rpx;
  }
  
  .image-item {
    position: relative;
    width: 180rpx;
    height: 180rpx;
    
    image {
      width: 100%;
      height: 100%;
      border-radius: 8rpx;
    }
    
    .delete-btn {
      position: absolute;
      right: -10rpx;
      top: -10rpx;
      width: 40rpx;
      height: 40rpx;
      background-color: rgba(0, 0, 0, 0.5);
      color: #fff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  
  .upload-btn {
    width: 180rpx;
    height: 180rpx;
    background-color: #f8f8f8;
    border-radius: 8rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    
    .icon-add {
      font-size: 60rpx;
      color: #999;
    }
  }
}

.contact-input {
  width: 100%;
  height: 80rpx;
  padding: 0 20rpx;
  background-color: #f8f8f8;
  border-radius: 12rpx;
  font-size: 28rpx;
}

.submit-btn {
  width: 100%;
  height: 88rpx;
  background-color: #6c5ce7;
  color: #fff;
  border-radius: 44rpx;
  font-size: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:active {
    opacity: 0.8;
  }
}
</style>
