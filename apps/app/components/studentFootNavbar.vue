<template>
  <view class="navbar-container" :style="{ backgroundColor: bgColor }">
    <view class="navbar">
      <view class="bubble-wrapper">
        <view id="bubble1" class="bubble">
          <text class="icon"><u-icon name="home" color="#fff" size="24"></u-icon></text>
        </view>
        <view id="bubble2" class="bubble">
          <text class="icon"><u-icon name="chat" color="#fff" size="24"></u-icon></text>
        </view>
        <view id="bubble3" class="bubble">
          <text class="icon"><u-icon name="bell" color="#fff" size="24"></u-icon></text>
        </view>
        <view id="bubble4" class="bubble">
          <text class="icon"><u-icon name="account" color="#fff" size="24"></u-icon></text>
        </view>
      </view>
      <view class="menu-wrapper">
        <view id="menu1" :class="['menu-element', activeTab === '1' ? 'active' : '']" @click="move('1', '50px', '#ffcc80')">
          <u-icon name="home-fill" :color="activeTab === '1' ? '#92aeaf' : '#333'" size="24"></u-icon>
        </view>
        <view id="menu2" :class="['menu-element', activeTab === '2' ? 'active' : '']" @click="move('2', '150px', '#81d4fa')">
          <u-icon name="bell-fill" :color="activeTab === '2' ? '#92aeaf' : '#333'" size="24"></u-icon>
        </view>
        <view id="menu3" :class="['menu-element', activeTab === '3' ? 'active' : '']" @click="move('3', '250px', '#c5e1a5')">
          <up-icon name="grid-fill" :color="activeTab === '3' ? '#92aeaf' : '#333'" size="24"></up-icon>
        </view>
        <view id="menu4" :class="['menu-element', activeTab === '4' ? 'active' : '']" @click="move('4', '350px', '#ce93d8')">
          <u-icon name="account-fill" :color="activeTab === '4' ? '#92aeaf' : '#333'" size="24"></u-icon>
        </view>
      </view>
    </view>
    <view class="bg-wrapper">
      <view class="bg" :style="{ backgroundColor: bgColor }"></view>
      <view class="bg-bubble" :style="{ left: bubblePosition, backgroundColor: bgColor }"></view>
    </view>
    
    <!-- SVG滤镜 -->
    <view class="svg-container">
      <svg width="0" height="0">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur" id="blurFilter"/>
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -15" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
          </filter>
        </defs>
      </svg>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
// #ifdef H5
import gsap from 'gsap';
// #endif

const bubblePosition = ref('50px');
const bgColor = ref('#ffffff');
const activeTab = ref('1');

// 定义emit
const emit = defineEmits(['tab-change']);

const move = (id, position, color) => {
  console.log('move', id, position, color);
  // 更新状态
  bubblePosition.value = position;
  bgColor.value = color;
  activeTab.value = id;
  
  // 创建 GSAP 动画，仅在 H5 环境执行，其他平台使用 CSS 过渡即可
  // #ifdef H5
  const tl = gsap.timeline();
  tl.to(".bg-bubble", {duration: 0.15, bottom: "-10px", ease: "ease-out"}, 0)
    .to("#bubble1", {duration: 0.1, y: "120%", boxShadow: 'none', ease: "ease-out"}, 0)
    .to("#bubble2", {duration: 0.1, y: "120%", boxShadow: 'none', ease: "ease-out"}, 0)
    .to("#bubble3", {duration: 0.1, y: "120%", boxShadow: 'none', ease: "ease-out"}, 0)
    .to("#bubble4", {duration: 0.1, y: "120%", boxShadow: 'none', ease: "ease-out"}, 0)
    .to(".icon", {duration: 0.05, opacity: 0, ease: "ease-out"}, 0)
    .to(".bg-bubble", {duration: 0.2, left: position, ease: "ease-in-out"}, 0.1)
    .to(".bg-bubble", {duration: 0.15, bottom: "-30px", ease: "ease-out"}, '-=0.2')
    .to(`#bubble${id}`, {duration: 0.15, y: "0%", opacity: 1, boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)', ease: "ease-out"}, '-=0.1')
    .to(`#bubble${id} .icon`, {duration: 0.15, y: "0%", opacity: 0.7, ease: "ease-out"}, '-=0.1')
    .to(".navbar-container", {duration: 0.3, backgroundColor: color, ease: "ease-in-out"}, 0)
    .to(".bg", {duration: 0.3, backgroundColor: color, ease: "ease-in-out"}, 0)
    .to(".bg-bubble", {duration: 0.3, backgroundColor: color, ease: "ease-in-out"}, 0);
  // #endif
  
  emit('tab-change', id);
};

onMounted(() => {
  move('1', '50px', '#ffffff');
});
</script>

<style scoped>
.navbar-container {
  width: 100%;
  height: 100%;
  background-color: #ffffff;
  display: flex;
  justify-content: flex-end;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  transition: background-color 0.3s ease-in-out;
}

.navbar {
  width: 100%;
  height: 120rpx;
  background-color: #fff;
  position: absolute;
  bottom: 0;
  z-index: 10;
}

.bubble-wrapper {
  position: absolute;
  display: flex;
  justify-content: space-around;
  width: 100%;
  bottom: 25rpx;
  z-index: 3;
}

.bubble {
  position: relative;
  background-color: #fff;
  width: 45px;
  height: 45px;
  bottom: -4px;
  border-radius: 50%;
  z-index: 1;
  transform: translateY(120%);
  display: flex;
  justify-content: center;
  align-items: center;
}

.icon {
  opacity: 0;
  display: flex;
  justify-content: center;
  align-items: center;
}

#bubble1 {
  transform: translateY(0%);
  box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
}

#bubble1 .icon {
  opacity: 0.7;
}

.bg-wrapper {
  filter: url(#goo);
  width: 100%;
  height: 20px;
  position: absolute;
  bottom: 120rpx;
  overflow: hidden;
}

.bg {
  background-color: #ffffff;
  width: 120%;
  height: 50px;
  margin-left: -10%;
  transition: background-color 0.3s ease-in-out;
}

.bg-bubble {
  position: absolute;
  background-color: #ffffff;
  width: 140rpx;
  height: 14px;
  border-radius: 50%;
  bottom: -30rpx;
  left: 50px;
  transform: translateX(-50%);
  transition: all 0.3s ease;
}

.menu-wrapper {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 5;
}

.menu-element {
  opacity: 0.6;
  cursor: pointer;
  width: 25%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.menu-element:hover {
  opacity: 0.8;
}
.menu-element.active {
  opacity: 2;
  font-weight: bold;
}
.svg-container {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}
</style>