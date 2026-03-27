<template>
  <view class="user-profile">
    <!-- 顶部用户信息区域 -->
    <view class="user-info-section">
      <view class="avatar-container">
        <image class="avatar" :src="userInfo.avatar" mode="aspectFill"></image>
      </view>
      <view class="user-details">
        <text class="username">{{userInfo.username}}</text>
        <text class="user-id">ID: {{userInfo.userId}}</text>
      </view>
    </view>

    <!-- 用户数据统计 -->
    <view class="user-stats">
      <view class="stat-item">
        <text class="stat-number">{{userInfo.followers}}</text>
        <text class="stat-label">关注</text>
      </view>
      <view class="stat-item">
        <text class="stat-number">{{userInfo.following}}</text>
        <text class="stat-label">粉丝</text>
      </view>
      <view class="stat-item">
        <text class="stat-number">{{userInfo.likes}}</text>
        <text class="stat-label">获赞</text>
      </view>
    </view>

    <!-- 功能菜单列表 -->
    <view class="menu-list">
      <view class="menu-item" v-for="(item, index) in menuItems" :key="index" @click="handleMenuClick(item)">
        <view class="menu-item-content">
          <u-icon :name="item.icon" size="24"></u-icon>
          <text class="menu-text">{{item.title}}</text>
        </view>
        <u-icon name="arrow-right" size="16"></u-icon>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      userInfo: {
        username: '用户名称',
        userId: '12345678',
        avatar: '/static/default-avatar.png',
        followers: 0,
        following: 0,
        likes: 0
      },
      menuItems: [
        { title: '我的收藏', icon: 'star', path: '/pages/collection/index' },
        { title: '历史记录', icon: 'clock', path: '/pages/history/index' },
        { title: '系统设置', icon: 'setting', path: '/pages/settings/index' },
        { title: '关于我们', icon: 'info', path: '/pages/about/index' }
      ]
    }
  },
  methods: {
    handleMenuClick(item) {
      uni.navigateTo({
        url: item.path
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.user-profile {
  min-height: 100vh;
  background-color: #f8f8f8;
  
  .user-info-section {
    padding: 30rpx;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    
    .avatar-container {
      margin-right: 20rpx;
      
      .avatar {
        width: 120rpx;
        height: 120rpx;
        border-radius: 60rpx;
      }
    }
    
    .user-details {
      .username {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
      }
      
      .user-id {
        font-size: 24rpx;
        color: #999;
        margin-top: 8rpx;
      }
    }
  }
  
  .user-stats {
    display: flex;
    padding: 20rpx 0;
    background-color: #ffffff;
    margin-bottom: 20rpx;
    
    .stat-item {
      flex: 1;
      text-align: center;
      
      .stat-number {
        font-size: 28rpx;
        font-weight: bold;
        color: #333;
      }
      
      .stat-label {
        font-size: 24rpx;
        color: #999;
        margin-top: 4rpx;
      }
    }
  }
  
  .menu-list {
    background-color: #ffffff;
    
    .menu-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 30rpx;
      border-bottom: 1rpx solid #f5f5f5;
      
      .menu-item-content {
        display: flex;
        align-items: center;
        
        .menu-text {
          margin-left: 20rpx;
          font-size: 28rpx;
          color: #333;
        }
      }
    }
  }
}
</style>
