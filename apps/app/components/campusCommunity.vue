<template>
  <view class="campus-community">
    <text class="title">
      校园社区
    </text>
    <!-- 社区内容列表 -->
    <scroll-view scroll-y class="post-list">
      <view v-for="(post, index) in posts" :key="index" class="post-item">
        <!-- 用户信息区 -->
        <view class="user-info">
          <image :src="post.avatar" class="avatar"></image>
          <view class="info-right">
            <text class="nickname">{{post.nickname}}</text>
            <text class="time">{{post.time}}</text>
          </view>
        </view>
        
        <!-- 帖子内容 -->
        <view class="post-content">
          <text class="text-content">{{post.content}}</text>
          <!-- 图片网格 -->
          <view class="image-grid" v-if="post.images && post.images.length">
            <image 
              v-for="(img, imgIndex) in post.images" 
              :key="imgIndex"
              :src="img"
              mode="aspectFill"
              @click="previewImage(post.images, imgIndex)"
            ></image>
          </view>
        </view>

        <!-- 互动区域 -->
        <view class="interaction">
          <view class="like" @click="handleLike(index)">
            <u-icon name="thumb-up" :color="post.isLiked ? '#6366f1' : '#666'"></u-icon>
            <text>{{post.likes}}</text>
          </view>
          <view class="comment" @click="handleComment(index)">
            <u-icon name="chat" color="#666"></u-icon>
            <text>{{post.comments.length}}</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  name: 'CampusCommunity',
  data() {
    return {
      posts: [
        {
          avatar: '/static/avatar1.png',
          nickname: '王小凡',
          time: '10分钟前',
          content: '今天在实验室做了一个很有趣的项目...',
          images: ['/static/post1.jpg', '/static/post2.jpg'],
          likes: 23,
          isLiked: false,
          comments: [
            { user: '刘若曦', content: '是李老师带的那个实验课吗' }
          ]
        },
        {
          avatar: '/static/avatar1.png',
          nickname: '张劲松',
          time: '32分钟前',
          content: '校园跑ing',
          images: ['/static/post5.jpg'],
          likes: 9,
          isLiked: false,
          comments: [
          ]
        },
        {
          avatar: '/static/avatar2.png',
          nickname: '刘若曦',
          time: '50分钟前',
          content: '花开了',
          images: ['/static/post3.jpg'],
          likes: 153,
          isLiked: true,
          comments: [
            
          { user: '小明', content: '太棒了！' },
          { user: '小明', content: '太棒了！' },
          { user: '小明', content: '太棒了！' },
          { user: '小明', content: '太棒了！' },
          ]
        },
        {
          avatar: '/static/avatar2.png',
          nickname: '刘玲',
          time: '1小时前',
          content: '背单词！！！',
          likes: 4,
          isLiked: false,
          comments: [
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
          ]
        },
        {
          avatar: '/static/avatar1.png',
          nickname: '唐康运',
          time: '3小时前',
          content: '跑步...累死了',
          images: ['/static/post4.jpg'],
          likes: 12,
          isLiked: false,
          comments: [
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
          ]
        },
        
        {
          avatar: '/static/avatar2.png',
          nickname: '何芳',
          time: '一天前',
          content: '有小猫！！',
          images: ['/static/post6.jpg'],
          likes: 174,
          isLiked: true,
          comments: [
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },

          ]
        },
        {
          avatar: '/static/avatar1.png',
          nickname: '杨浩',
          time: '一天前',
          content: '有没有人一起备战六级的',
          likes: 85,
          isLiked: true,
          comments: [
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },

          ]
        },
        
        {
          avatar: '/static/avatar2.png',
          nickname: '何芳',
          time: '一天前',
          content: '外卖被偷了TVT',
          likes: 34,
          isLiked: true,
          comments: [
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
            { user: '小明', content: '太棒了！' },
          ]
        },
        
      ]
    }
  },
  methods: {
    handleLike(index) {
      const post = this.posts[index]
      post.isLiked = !post.isLiked
      post.likes += post.isLiked ? 1 : -1
    },
    handleComment(index) {
      // 实现评论功能
      console.log('评论帖子:', index)
    },
    previewImage(images, current) {
      uni.previewImage({
        urls: images,
        current: current
      })
    }
  }
}
</script>

<style scoped>
.campus-community {
  background: transparent;
  min-height: 100vh;
  width: 100%;
  margin-bottom: 100rpx;
}
.title{
  font-size: 36rpx;
  color: #333;
  left: 40rpx;
  position: relative;
  border-left:3px solid #6366f1;
  padding: 0 15rpx;
  margin-bottom: 20rpx;
}
.post-list {
  padding: 20rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top:10rpx;
}

.post-item {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 12rpx rgba(99, 101, 241, 0.308);
  border: 1px solid #6d6d6d3f;
  width: 93%;
  box-sizing: border-box;
}

.user-info {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  border: 2rpx solid #6366f1;
}

.info-right {
  margin-left: 20rpx;
}

.nickname {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
}

.time {
  font-size: 24rpx;
  color: #999;
  margin-left: 20rpx;
}

.post-content {
  margin: 20rpx 0;
}

.text-content {
  font-size: 28rpx;
  color: #333;
  line-height: 1.6;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10rpx;
  margin-top: 20rpx;
}

.image-grid image {
  width: 100%;
  height: 200rpx;
  border-radius: 10rpx;
}

.interaction {
  display: flex;
  margin-top: 20rpx;
  border-top: 2rpx solid #f0f0f0;
  padding-top: 20rpx;
}

.like, .comment {
  display: flex;
  align-items: center;
  margin-right: 40rpx;
  font-size: 24rpx;
  color: #666;
}

.like text, .comment text {
  margin-left: 10rpx;
}
</style>
