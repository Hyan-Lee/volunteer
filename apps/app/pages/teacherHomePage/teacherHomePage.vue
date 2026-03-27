<template>
  <view class="page-container">
   <view class="content">
     <home-page v-if="currentTab === 1"></home-page>
     <messages v-if="currentTab === 2"></messages>
   </view>
   
   <view class="footer">
     <footer-navbar @tab-change="handleTabChange" :current="currentTab"></footer-navbar>
   </view>
 </view> 
</template>
<script setup>
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app'
import FooterNavbar from '@/components/footerNavbar.vue';
import Messages from '@/components/messages.vue';
import HomePage from '@/components/homePage.vue';

const currentTab = ref(2);

// 页面加载时接收参数
onLoad((option) => {
  console.log(option);
  if (option.tab) {
    currentTab.value = Number(option.tab);
    console.log(currentTab.value);
  }
});


const handleTabChange = (tabId) => {
  currentTab.value = Number(tabId);
  switch(currentTab.value) {
    case 1:
      console.log('切换到课表');
      break;
    case 2:
      console.log('切换到消息');
      break;
  }
};
</script>
  
  <style scoped>
  .page-container {
    display: flex;
    flex-direction: column;
    max-height: 100vh;
  }
  
  .content {
    position: relative;
    width: 100%;
    top: -5px;
    padding-bottom: 20px;
    overflow-y: auto;
    flex-direction: column;
    align-items: center;
}
  .footer {
  height: 90rpx;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 200;
}
  </style>