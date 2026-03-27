
<template>
  
    <view class="container">
      <view class="circle">
      </view>
      <!-- 轮播图区域 -->
      <swiper class="swiper" circular autoplay interval="2000" :indicator-dots="false">
        <swiper-item v-for="(item, index) in swiperList" :key="index">
          <image :src="item.imageUrl" mode="aspectFill" class="swiper-image"/>
        </swiper-item>
      </swiper>
  
      <!-- 课表功能区 -->
      <view class="schedule-section">
        <uni-button class="schedule-button" @click="showTable">
          <up-icon name="calendar" size="40" color="#ffffff"/>
          <text class="schedule-text">我的课表</text>
        </uni-button>
      </view>
  
      <!-- 常用功能区 -->
      <view class="common-section">
        <text class="section-title">常用功能</text>
        <view class="grid-container">
          <view v-for="(item, index) in functionList" :key="index" class="grid-item" @click="goToPage(item.page)">
            <view class="icon-wrapper">
                <image :src="item.msgUrl" mode="aspectFill" class="utilIcon"/>
            </view>
            <text class="grid-text">{{ item.title }}</text>
          </view>
        </view>
      </view>
      
      <view class="personal-section">
        <uni-button type="default" class="logout-button" @click="logout">
          <up-icon name="close-circle-fill" size="20" color="#ff5a5f"/>
          <text class="logout-text">退出登录</text>
        </uni-button>
      </view>
      
      <view class="ai-assistant" @click="showDialogue">
        <image :src="aiAssistantImage" mode="aspectFill" class="aiIcon"/>
    </view>
  
      <!-- 底部导航栏 -->
     <!--  <view class="tab-bar">
        <view class="tab-item active">
          <up-icon name="home" size="24" color="#2979ff"/>
          <text class="tab-text">首页</text>
        </view>
        <view class="tab-item">
          <up-icon name="bell-fill" size="24" color="#999999"/>
          <text class="tab-text">通知</text>
        </view>
      </view> -->
    
    
    </view>

    <view class="message-page" :class="{ 'show-dialogue': isShowDialogue }" v-if="isShowDialogue">
        <view class="close-icon" @click="closeDialogue">
            <up-icon name="close" size="24" color="#2979ff"/>
        </view>
        <span class="title">Hi~我是你的AI小助手！</span>
        <span class="content">{{ displayText }}</span>

        <scroll-view 
            class="chat-container" 
            scroll-y 
            :scroll-into-view="lastMessageId"
            :scroll-with-animation="true"
            :scroll-top="scrollTop">
            <view class="messages-wrapper">
                <view v-for="(msg, index) in chatMessages" :key="index" 
                    :class="['message', msg.type === 'user' ? 'message-user' : 'message-ai']"
                    :id="'msg-' + index">
                    <text>{{ msg.content }}</text>
                </view>
                <view v-if="isThinking" class="message message-ai thinking" :id="'msg-thinking'">
                    <view class="dot-loading">
                        <view class="dot"></view>
                        <view class="dot"></view>
                        <view class="dot"></view>
                    </view>
                </view>
            </view>
        </scroll-view>

    <view class="input-container">
        <view class="voice-btn" @click="startVoiceInput">
            <image src="/static/say.png" mode="aspectFill" class="aiIcon"/>
        </view>
        <text class="voice-tip">按住说话</text>
        <input class="message-input" 
               v-model="inputMessage" 
               placeholder="请输入您的问题..."
               :disabled="isThinking"
               @confirm="sendMessage"/>
        <view class="send-btn" @click="sendMessage">
            <!-- <up-icon name="arrow-up" size="24" color="#ffffff"/> -->
            <image src="/static/send2.png" mode="aspectFill" class="aiIcon"/>
        </view>
    </view>
    </view>
  </template>
  
  <script setup>
    import api from '@/api/api.js'
  import { ref, onMounted, nextTick, watch, computed } from 'vue';
  import aiAssistantImage from '@/static/deepseek.png';
  import FooterNavbar from '@/components/footerNavbar.vue';
  import {
		useDataStore
	} from '@/store/store.js';
  const isThinking=ref(false);
  const currentTab = ref(2);
  const dataStore=useDataStore()
  const role = dataStore.role ?? uni.getStorageSync('userRole');
  const goToPage=(page)=>{
    if (!page) {
      uni.showToast({ title: '更多功能开发中', icon: 'none' });
      return;
    }
    uni.navigateTo({ url: page });
  }
  const showTable=()=>{
    uni.navigateTo({
			url: '/pages/coursesTable/coursesTable'
		});
  }
  const swiperList = ref([
    {
      imageUrl: 'https://ai-public.mastergo.com/ai/img_res/5617d7a2d4eb01bf2b2c040ba30aa3d5.jpg'
    },
    {
      imageUrl: 'https://ai-public.mastergo.com/ai/img_res/d3446724c2286b967c5c49dfef23f07a.jpg'
    },
    {
      imageUrl: 'https://ai-public.mastergo.com/ai/img_res/6362f699ee826999a3269229fb1ff2bd.jpg'
    },
    {
      imageUrl: 'https://ai-public.mastergo.com/ai/img_res/4a165b423b41d4593854924f2d475b18.jpg'
    }
  ]);
  
  const functionList = computed(() => {
    if (String(role) === '1') {
      // 学生常用功能
      return [
        { title: '请假', icon: 'file-text-fill', msgUrl: '/static/apply.png', page: '/pages/teacherLeavingPage/teacherLeaving' },
        { title: '预约教室', icon: 'home', msgUrl: '/static/classroom.png', page: '/pages/selectClassroom/selectClassroom' },
         { title: '偏好时间', icon: 'clock', msgUrl: '/static/time.png', page: '/pages/selectTime/selectTime' },
        { title: '学期选课', icon: 'checkmark-circle-fill', msgUrl: '/static/select.png', page: '/pages/selectCourse/selectCourse' },
        { title: '意见反馈', icon: 'chat', msgUrl: '/static/feedback.png', page: '/pages/feedBack/feedBack' },
        { title: '更多', icon: 'more-circle', msgUrl: '/static/more.png', page: '' }
      ];
    } else {
      // 教师常用功能
      return [
        { title: '请假', icon: 'file-text-fill', msgUrl: '/static/apply.png', page: '/pages/teacherLeavingPage/teacherLeaving' },
        { title: '预约教室', icon: 'home', msgUrl: '/static/classroom.png', page: '/pages/selectClassroom/selectClassroom' },
        { title: '教师评分', icon: 'star', msgUrl: '/static/comment.png', page: '/pages/commentPage/commentPage' },
        { title: '校园社区', icon: 'grid', msgUrl: '/static/community.png', page: '/pages/studentPage/studentPage?tab=3' },
        { title: '意见反馈', icon: 'chat', msgUrl: '/static/feedback.png', page: '/pages/feedBack/feedBack' },
        { title: '更多', icon: 'more-circle', msgUrl: '/static/more.png', page: '' }
      ];
    }
  });
  const isShowDialogue = ref(false);

  const logout = () => {
    try {
      // 清除本地存储与状态
      uni.removeStorageSync('userToken');
      uni.removeStorageSync('userRole');
      uni.removeStorageSync('userId');
      uni.removeStorageSync('batchId');
      dataStore.clearData && dataStore.clearData();
    } catch (e) {
      console.error('logout error:', e);
    }
    // 返回登录页
    uni.reLaunch({ url: '/pages/index/index' });
  };

  const handleTabChange = (tabId) => {
  currentTab.value = Number(tabId);
  switch(currentTab.value) {
    case 1:
      console.log('切换到课表');
      break;
    case 2:
      console.log('切换到消息');
      break;
    case 3:
      console.log('切换到通知');
      break;
    case 4:
      console.log('切换到个人中心');
      break;
  }
};
const showDialogue = () => {
  isShowDialogue.value = true;
  currentIndex = 0;
  displayText.value = '';
  typeText();
};
const closeDialogue = () => {
  isThinking.value=false
  isShowDialogue.value = false;
  chatMessages.value=[]
};
const fullText = "有什么和课程相关的问题请尽管问我吧！(已接入DeepSeek，深度思考更懂你！)";
const displayText = ref('');
let currentIndex = 0;

const typeText = () => {
  if (currentIndex < fullText.length) {
    displayText.value += fullText[currentIndex];
    currentIndex++;
    setTimeout(typeText, 50);
  }
};
const chatMessages = ref([
    {
        type: 'ai',
        content: '你好，我是你的AI小助手！'
    },

]);
const inputMessage = ref('');

const scrollTop = ref(0);
const lastMessageId = ref('');

const scrollToBottom = () => {
    nextTick(() => {
        const id = isThinking.value ? 'msg-thinking' : `msg-${chatMessages.value.length - 1}`;
        lastMessageId.value = id;
        scrollTop.value = 9999999;
    });
};

const sendMessage = async() => {
    if (!inputMessage.value.trim()) return;
    
    chatMessages.value.push({
        type: 'user',
        content: inputMessage.value
    });
    const data={
      question:inputMessage.value,
      batchId:3
    }
    isThinking.value=true
    const res=(await api.aiQuestion(data)).data
    if (res.code===200){
      chatMessages.value.push({
        type: 'ai',
        content: res.data.answer
      });
    }else{
      chatMessages.value.push({
        type: 'ai',
        content: '抱歉，我暂时无法回答您的问题。'
      });
    }
    isThinking.value=false
    inputMessage.value = '';
    
    nextTick(() => {
        scrollToBottom();
    });
};

const startVoiceInput = () => {
    uni.startRecord({
        success: (res) => {
            
        }
    });
};
watch(isThinking, (newVal) => {
    if (newVal) {
        nextTick(() => {
            scrollToBottom();
        });
    }
});

onMounted(() => {
  typeText();
});
</script>
  
<style lang="scss" scoped>
  page {
    height: 100%;
  }
  .circle{
  position: absolute;
  width: 470px;
  height: 200px;
  background-color: #ffffff9a;
  top: -100px;
  z-index: 91;
  border-radius: 50%;
  left: 50%;
  transform: translateX(-50%);
}
  .footer {
  height: 120rpx;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 99;
}
  .container {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    height: 100vh;
    z-index: 90;
    background: linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%); 
    background: -webkit-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -moz-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -o-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
    background: -ms-linear-gradient(180deg,#B7BBFC 0%,#FFFFFF 84.49%);
  }
  
  .swiper {
    position: relative;
    width: 690rpx;
    height: 300rpx;
    margin: 50px auto 20px auto;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.445);
    z-index: 92;
  }
  .swiper-item {
    border-radius: 20px;
    overflow: hidden;
}
  .swiper-image {
    width: 100%;
    height: 100%;
    border-radius: 20px;
  }
  
  .schedule-section {
    padding: 30rpx;
    position: relative;
    margin-bottom: 30px;
  }
  
  .schedule-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 90%;
    background-image:linear-gradient(135deg,#e4a4e9 10%,#7f49fd77 100%);
    border-radius: 15px;
    height: 90px;
    border: 1px solid #ffffffc4;
  }
  
  .schedule-text {
    margin-left: 20rpx;
    font-size: 25px;
    color: #ffffff;
    letter-spacing: 10px;
  }
  
  .common-section {
    position: relative;
    padding: 15px;
    background-color: transparent;
    border-radius: 16rpx;
    margin: 0 30rpx 30rpx;
    height: 30vh;
    top:-20px;
  }
  
  .section-title {
    font-size: 16px;
    color: #333333;
    margin-bottom: 20px;
    font-weight: bold;
  }
  
  .grid-container {
    position: relative;
    top:3vh;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 30rpx;
  }
  
  .grid-item {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .icon-wrapper {
    width: 80rpx;  // 改用rpx单位
    height: 80rpx; // 改用rpx单位
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    border-radius: 100%;
    margin-bottom: 16rpx;
}
.utilIcon {
    width: 70rpx;   // 改用rpx单位
    height: 70rpx;  // 改用rpx单位
}
  .grid-text {
    font-size: 13px;
    color: #333333;
  }
  
  .personal-section {
    padding: 30rpx;
    margin-bottom: 120rpx;
  }
  
  .logout-button {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ffffff;
    border: 1px solid #ff5a5f;
  }
  
  .logout-text {
    margin-left: 10rpx;
    font-size: 14px;
    color: #ff5a5f;
  }
  
  .ai-assistant {
    position: fixed;
    right: 30rpx;
    bottom: 200rpx;
    width: 100rpx;
    height: 100rpx;
    background-color: transparent;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4rpx 16rpx rgba(41, 120, 255, 0.514);
    z-index: 999;
  }
  
  .aiIcon{
    height: 45px;
  }
  .tab-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 100rpx;
    background-color: #ffffff;
    display: flex;
    justify-content: space-around;
    align-items: center;
    border-top: 1px solid #eeeeee;
  }
  
  .tab-item {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .tab-text {
    margin-top: 6rpx;
    font-size: 12px;
    color: #999999;
  }
  
  .tab-item.active .tab-text {
    color: #2979ff;
  }


  .message-page {
    background-color: #ffffffee;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    height: 90vh;
    display: flex;
    flex-direction: column;
    position: fixed;
    overflow: hidden;
    z-index: 999;
    top:10vh;
    left:-1.5px;
    width: 100%;
    border-radius: 60px 60px 0 0;
    border:2px solid #2978ff57;
    transform: translateY(100%);
    transition: transform 0.3s ease-out;
    &.show-dialogue {
        transform: translateY(0);
    }

    .title {
        font-size: 25px;
        position: relative;
        left: 50px;
        top: 50px;
        background: linear-gradient(to right, #5729ff88, #7cb5ffb7, #93b1e4);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        font-weight: bold;
        }

    .content {
        font-size: 16px;
        position: relative;
        left: 50px;
        top: 60px;
        width: 290px;
        color: #0000009f;
        }
        .close-icon {
            position: absolute;
            right: 20px;
            top: 20px;
            padding: 10px;
            cursor: pointer;
            z-index: 101;
            
            &:hover {
            opacity: 0.8;
            }
        }
        .chat-container {
        margin-top: 6.5vh;
        height: calc(100% - 250px);
        padding: 20px;
        overflow-y: auto;
        z-index: 120;
        margin-bottom: 20px;
        .messages-wrapper {
            display: flex;
            flex-direction: column;
            min-height: 100%;
        }
        
    }

    .message {
        max-width: 70vw;
        margin: 1vh;
        padding: 12px;
        margin-bottom: 2vh;
        min-width: 50px;
        word-wrap: break-word;
        word-break: break-all;
        white-space: pre-wrap;  
    }

    .message-user {
        background-color: #a987e9;
        color: #ffffff;
        align-self: flex-end;
        margin-left: auto;
        position: relative;
        right: 30px;
        border-radius: 15px 15px 0 15px;
    }

    .message-ai {
        background-color: #ffffff;
        color: #735897;
        border:1px solid #735897;
        align-self: flex-start;
        border-radius: 15px 15px 15px 0;
    }

    .input-container {
        position: relative;
        bottom: 15px;
        height: 50px;
        left: 0;
        right: 0;
        padding: 10px 20px;
        background-color: #ffffff;
        display: flex;
        align-items: center;
        gap: 10px;
        border-top: 1px solid #eee;
    }

    .message-input {
        flex: 1;
        height: 40px;
        padding: 0 15px;
        border-radius: 20px;
        background-color: #ffffff;
        border:1.5px solid #8063afad;
        font-size: 14px;
    }

    .voice-btn, .send-btn {
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
    }
    .voice-tip {
        position: absolute;
        font-size: 12px;
        color: #8063af;
        top: 55px;
        left: 16px;
    }

    .send-btn {
        background-color: transparent;
    } 
    }
    .thinking {
    padding: 20px !important;
    
    .dot-loading {
        display: flex;
        gap: 8px;
        align-items: center;
        justify-content: center;
        
        .dot {
            width: 8px;
            height: 8px;
            background-color: #2979ff;
            border-radius: 50%;
            animation: bounce 1.4s infinite ease-in-out both;
            
            &:nth-child(1) {
                animation-delay: -0.32s;
            }
            
            &:nth-child(2) {
                animation-delay: -0.16s;
            }
        }
    }
}
@keyframes bounce {
    0%, 80%, 100% { 
        transform: scale(0);
    } 
    40% { 
        transform: scale(1.0);
    }
}
  </style>