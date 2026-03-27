<template>
  <view class="container">
    <!-- 筛选区域 -->
    <view class="filter-section">
      <u-dropdown>
        <u-dropdown-item v-model="selectedType" :title="'教室类型'" :options="roomTypes"></u-dropdown-item>
        <u-dropdown-item v-model="selectedCampus" :title="'校区'" :options="campusOptions"></u-dropdown-item>
      </u-dropdown>
    </view>

    <!-- 教室列表 -->
    <view class="classroom-list">
      <view v-for="room in filteredClassrooms" :key="room.classroomId" class="classroom-item">
        <view class="room-info">
          <text class="room-name">{{room.classroomName}}</text>
          <text class="room-type">{{room.type}}</text>
          <text class="capacity">容量: {{room.capacity}}人</text>
          <text class="distance" v-if="room.distance">距离: {{room.distance}}米</text>
        </view>
        <view class="action-buttons">
          <u-button @click="handleReservation(room)" class="preview" >预约</u-button>
          <u-button @click="handleCancel(room)" v-if="room.isReserved" type="error" size="mini">取消预约</u-button>
        </view>
      </view>
    </view>

    <!-- 预约弹窗 -->
    <u-popup :show="showReservationPopup" mode="center" style="z-index: 999;">
      <view class="reservation-popup">
        <view class="popup-title">预约教室</view>
        <view class="time-section">
          <view class="time-item">
            <up-datetime-picker
            hasInput
            :show="showStartTime"
            :minDate="minDate"
            :maxDate="maxDate"
            v-model="reservationStartTime"
            @confirm="handleStartTimeConfirm"
            mode="datetime"
        ></up-datetime-picker>
          </view>
          <view class="time-item">
            <up-datetime-picker
            hasInput
            :minDate="minDate"
            :maxDate="maxDate"
            :show="showEndTime"
            v-model="reservationEndTime"
            @confirm="handleEndTimeConfirm"
            mode="datetime"
        ></up-datetime-picker>
          </view>
        </view>
        <u-input v-model="reservationReason" type="textarea" placeholder="请输入预约理由"/>
        <view class="popup-buttons">
          <u-button @click="showReservationPopup = false" class="cancel">取消</u-button>
          <u-button @click="confirmReservation" class="previewButton">确认</u-button>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script setup>
import { ref, computed, onMounted , watch} from 'vue'
import api from '@/api/api.js'
// 响应式状态

const selectedType = ref(null)
const selectedCampus = ref(null)
const showReservationPopup = ref(false)
const reservationReason = ref('')
const currentRoom = ref(null)
const userLocation = ref(null)
const showEndTime=ref(false)
const showStartTime=ref(false)
const minDate = ref(new Date().getTime())
const maxDate = ref(new Date().getTime() + 30 * 24 * 60 * 60 * 1000)
const classrooms = ref([
        {
            "classroomId": 1,
            "capacity": 150,
            "type": "实验室",
            "classroomName": "7301",
            "campusName": "主校区"
        },
        {
            "classroomId": 3,
            "capacity": 160,
            "type": "讲堂",
            "classroomName": "1301",
            "campusName": "主校区"
        },
        {
            "classroomId": 4,
            "capacity": 70,
            "type": "普通教室",
            "classroomName": "7501",
            "campusName": "主校区"
        },
        {
            "classroomId": 9,
            "capacity": 70,
            "type": "普通教室",
            "classroomName": "7502",
            "campusName": "主校区"
        },
        {
            "classroomId": 11,
            "capacity": 70,
            "type": "普通教室",
            "classroomName": "7504",
            "campusName": "主校区"
        },
        {
            "classroomId": 16,
            "capacity": 70,
            "type": "讲堂",
            "classroomName": "7505",
            "campusName": "主校区"
        },
        {
            "classroomId": 17,
            "capacity": 70,
            "type": "讲堂",
            "classroomName": "7401",
            "campusName": "主校区"
        },
        {
            "classroomId": 18,
            "capacity": 70,
            "type": "讲堂",
            "classroomName": "7402",
            "campusName": "主校区"
        },
        {
            "classroomId": 20,
            "capacity": 70,
            "type": "讲堂",
            "classroomName": "3401",
            "campusName": "主校区"
        },
])
// 常量数据
const typeList=ref([])
const campusList=ref([])
const getData=async()=>{
  const data={
    page:1,
    size:20
  }
  const res=await api.getCampus(data)
  campusList.value=res.data.records
  campusOptions=campusList.value.map((item)=>{
    return {
      label:item.campusName,
      value:item.campusId
    }
  })
  const response=await api.getType()
  typeList.value=response.data.records
  typeOptions=typeList.value.map((item)=>{
    return {
      label:item.description,
      value:item.code
    }
  })
}
const roomTypes = [
  { label: '全部', value: '' },
  { label: '普通教室', value: '1' },
  { label: '讲堂', value: '2' },
  { label: '实验室', value: '3' }
]

const campusOptions = [
  { label: '全部', value: '' },
  { label: '主校区', value: '主校区' }
]

const reservationEndTime=ref()
const reservationStartTime=ref()
const handleStartTimeConfirm=()=>{
  console.log('开始时间确认',reservationStartTime.value)
  showStartTime.value=false
}
const handleEndTimeConfirm=()=>{
  console.log('结束时间确认',reservationEndTime.value)
  showEndTime.value=false
}
// 计算属性
const filteredClassrooms = computed(() => {
  return classrooms.value.filter(room => {
    const typeMatch = !selectedType.value || room.type === getRoomTypeDesc(selectedType.value)
    const campusMatch = !selectedCampus.value || room.campusName === selectedCampus.value
    return typeMatch && campusMatch
  })
})

watch(selectedCampus, (newValue) => {
  if (newValue !== undefined) {
    getClassrooms(newValue)
  }
})

const getClassrooms = async (id) => {
  try {
    console.log('id', id)
     const response = await api.getClassroom(id)
    classrooms.value = response.data
  } catch (error) {
    uni.$u.toast('获取教室列表失败')
  }
}

const handleReservation = (room) => {
  currentRoom.value = room
  console.log('预约教室', room)
  showReservationPopup.value = true
}

const confirmReservation = async () => {
  if (!reservationReason.value.trim()) {
    uni.$u.toast('请输入预约理由')
    return
  }
  if (!reservationStartTime.value || !reservationEndTime.value) {
    uni.$u.toast('请选择预约时间')
    return
  }
  if (reservationStartTime.value >= reservationEndTime.value) {
    uni.$u.toast('结束时间必须晚于开始时间')
    return
  }

  const data = {
    entityType: getType(currentRoom.value.type),
    classroomId: currentRoom.value.classroomId,
    description: reservationReason.value,
    startTime: reservationStartTime.value,
    endTime: reservationEndTime.value,
  }
  try {
    const response = await api.reserveClassroom(data)
    uni.$u.toast('预约成功')
    showReservationPopup.value = false
    // 重置表单
    reservationReason.value = ''
    reservationStartTime.value = ''
    reservationEndTime.value = ''
  } catch (error) {
    uni.$u.toast('预约失败')
  }
}
const getType=(type)=>{
  typeList.value.forEach((item)=>{
    if(item.description===type){
      return item.code
    }
  })
}

const handleCancel = async (room) => {
  try {
    await uni.$api.delete(`/api/reservations/${room.classroomId}`)
    uni.$u.toast('取消预约成功')
    getClassrooms()
  } catch (error) {
    uni.$u.toast('取消预约失败')
  }
}

const getRoomTypeDesc = (code) => {
  const types = {
    '1': '普通教室',
    '2': '讲堂',
    '3': '实验室'
  }
  return types[code] || ''
}
onMounted(() => {
  getData()
})
</script>

<style scoped>
.time-section {
  margin: 20rpx 0;
}

.time-item {
  margin: 10rpx 0;
}

.time-item text {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 10rpx;
  display: block;
}
.container {
  padding: 20rpx;
  background: linear-gradient(135deg, #ebe8fb 0%, #f9e9ee 100%);
}

.filter-section {
  margin-bottom: 70rpx;
  height: 50px;
  position: relative;
  top: 20px;
}
:deep(.u-dropdown__menu__item__text) {
  font-size: 20px !important;
  color: #727272 !important;
}

:deep(.u-dropdown__menu) {
  background-color: transparent !important;
}
:deep(.u-dropdown__content) {
  background-color: #ffffffd4 !important;
}
:deep(.u-dropdown__content__item) {
  background-color: #ffffffd4 !important;
}

:deep(.u-dropdown__content__item--active) {
  background-color: #f0f7f7 !important;
  color: #9492af !important;
}
.classroom-list .classroom-item {
  background-color: #ffffffd4;
  padding: 20rpx;
  margin-bottom: 20rpx;
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 90px;
}

.classroom-list .classroom-item .room-info {
  flex: 1;
  position: relative;
  left: 20px;
}

.classroom-list .classroom-item .room-info .room-name {
  font-size: 20px;
  font-weight: bold;
  color: #979aa9;
  margin-bottom: 8rpx;
}
.preview{
  width: 70px;
  height: 40px;
  position: relative;
  background-color: transparent;
  border: 1px solid #979aa9;
  border-radius: 10px;
  z-index: 9;
  font-size:18px;
  color:#9297af;
}
.previewButton{
  width: 100px;
  height: 30px;
  position: relative;
  background-color: transparent;
  border: 1px solid #9797a9;
  border-radius: 4px;
  z-index: 9;
  font-size:14px;
  color:#9296af;
  position: relative;
  left: 36px;
}
.cancel{
  width: 100px;
  height: 30px;
  position: relative;
  background-color: transparent;
  border: 1px solid #979aa9;
  border-radius: 4px;
  z-index: 9;
  font-size:14px;
  color:#929aaf;
  position: relative;
  left: -35px;

}
.classroom-list .classroom-item .room-info .room-type,
.classroom-list .classroom-item .room-info .capacity,
.classroom-list .classroom-item .room-info .distance {
  font-size: 13px;
  color: #666;
  margin-top: 10rpx;
  display: block;
}

.classroom-list .classroom-item .action-buttons {
  display: flex;
  gap: 10rpx;
}

.reservation-popup {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 12rpx;
  width: 600rpx;
  z-index: 1000;
}

.reservation-popup .popup-title {
  font-size: 32rpx;
  font-weight: bold;
  text-align: center;
  margin-bottom: 30rpx;
}

.reservation-popup .popup-buttons {
  margin-top: 30rpx;
  display: flex;
  justify-content: space-around;
}
</style>