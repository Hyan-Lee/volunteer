<template>
  <view class="navbar-container" :style="{ backgroundColor: bgColor }">
    <view class="navbar">
      <view class="bubble-wrapper">
        <view id="bubble1" class="bubble">
          <text class="icon">
          <image src="/static/logoBc.png" class="logoBc"/>
          </text>
        </view>
        <view id="bubble2" class="bubble">
          <text class="icon"><image src="/static/logoBc.png" class="logoBc"/></text>
        </view>
      </view>
      <view class="menu-wrapper">
        <view id="menu1" :class="['menu-element', activeTab === '1' ? 'active' : '']" @click="move('1', '50px', '#ffcc80')">
          <image src="/static/home.png"  class="aiIcon"/>
        </view>
        <view id="menu2" :class="['menu-element', activeTab === '2' ? 'active' : '']" @click="move('2', '150px', '#81d4fa')">
          <image src="/static/bell1.png" class="aiIcon"/>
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

// 接收父组件传入的当前选中 Tab（用于初始状态同步）
const props = defineProps({
  current: { type: Number, default: 1 }
});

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
    .to("#bubble1", {duration: 0.1, y: "120%", ease: "ease-out"}, 0)
    .to("#bubble2", {duration: 0.1, y: "120%", ease: "ease-out"}, 0)
    .to("#bubble3", {duration: 0.1, y: "120%", ease: "ease-out"}, 0)
    .to("#bubble4", {duration: 0.1, y: "120%", ease: "ease-out"}, 0)
    .to(".icon", {duration: 0.05, opacity: 0, ease: "ease-out"}, 0)
    .to(".bg-bubble", {duration: 0.2, left: position, ease: "ease-in-out"}, 0.1)
    .to(".bg-bubble", {duration: 0.15, bottom: "-30px", ease: "ease-out"}, '-=0.2')
    .to(`#bubble${id}`, {duration: 0.15, y: "0%", opacity: 1, ease: "ease-out"}, '-=0.1')
    .to(`#bubble${id} .icon`, {duration: 0.15, y: "0%", opacity: 0.7, ease: "ease-out"}, '-=0.1')
  // #endif
  
  emit('tab-change', id);
};

onMounted(() => {
  // 根据父组件传入的 current 初始化位置与颜色（2 个菜单场景）
  const initId = String(props.current || 1);
  const initPos = initId === '2' ? '150px' : '50px';
  const initColor = initId === '2' ? '#81d4fa' : '#ffffff';
  move(initId, initPos, initColor);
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

.icon-wrapper {
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    border-radius: 100%;
    margin-bottom: 16rpx;
    z-index: 10;
  }
  .aiIcon{
    height: 40px;
    width: 40px !important;
    z-index: 10;
  }
.bubble-wrapper {
  position: absolute;
  display: flex;
  justify-content: space-around;
  width: 100%;
  bottom: 25rpx;
  z-index: -10;
}

.bubble {
  position: relative;
  background-color: #fff;
  width: 50px;
  height: 50px;
  bottom: -4px;
  border-radius: 50%;
  z-index: -10;
  transform: translateY(120%);
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}
.logoBc{
  width: 40px;
  height: 30px;
  z-index: -10;
  position: relative;
  left: 10px;
  top: 10px;
  opacity: 0.8;
}
.icon {
  opacity: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: -10;
}

#bubble1 {
  transform: translateY(0%);
  z-index: -10;
}

#bubble1 .icon {
  opacity: 0.7;
  z-index: -10;
}

.bg-wrapper {
  filter: url(#goo);
  width: 100%;
  height: 20px;
  position: absolute;
  bottom: 120rpx;
  overflow: hidden;
  z-index: -10;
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
  height: 40px;
  width: 40px;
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