import React, { useEffect, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { getActivities } from '@/api/chats'
import * as echarts from 'echarts'

const ActiveHot: React.FC = () => {
  const [option, setOption] = useState<any>({})

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response: any = await getActivities()
        if (response.code === 200) {
          const actives = response.data
          const sortedData = [...actives].sort((a: any, b: any) => b.checkInCount - a.checkInCount)
          
          setOption({
            backgroundColor: 'transparent',
            title: {
              text: '热门活动TOP榜',
              left: 'left',
              textStyle: {
                color: '#333',
                fontSize: 16,
                fontWeight: 600
              }
            },
            tooltip: {
              trigger: 'item',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              borderRadius: 8,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              padding: 12,
              formatter: (params: any) => {
                const data = params.data
                return `
                  <div class="font-bold text-gray-800 mb-2 border-b pb-1">${data.name}</div>
                  <div class="space-y-1 text-xs">
                    <div class="flex justify-between gap-4"><span class="text-gray-500">签到人数:</span> <span class="font-medium text-orange-500">${data.checkInCount}</span></div>
                    <div class="flex justify-between gap-4"><span class="text-gray-500">总名额:</span> <span class="font-medium text-gray-700">${data.totalParticipants}</span></div>
                    <div class="flex justify-between gap-4"><span class="text-gray-500">参与度:</span> <span class="font-medium text-blue-500">${((data.activeRate || 0) * 100).toFixed(0)}%</span></div>
                  </div>
                `
              }
            },
            grid: {
              top: 70, right: 20, bottom: 40, left: 20, containLabel: true
            },
            xAxis: {
              type: 'category',
              data: sortedData.map((item: any) => item.title),
              axisLabel: { 
                rotate: 30, 
                interval: 0,
                color: '#666',
                fontSize: 11,
                width: 80,
                overflow: 'truncate'
              },
              axisLine: { show: false },
              axisTick: { show: false }
            },
            yAxis: {
              type: 'value',
              name: '签到人数',
              min: 0,
              nameTextStyle: { color: '#999', padding: [0, 0, 0, 20] },
              splitLine: {
                lineStyle: { type: 'dashed', color: '#f0f0f0' }
              },
              axisLabel: { color: '#999' }
            },
            series: [
              {
                name: '总签到人数',
                data: sortedData.map((item: any) => ({
                  value: item.checkInCount,
                  name: item.title,
                  checkInCount: item.checkInCount,
                  totalParticipants: item.totalParticipants,
                  activeRate: item.totalParticipants > 0 ? item.checkInCount / item.totalParticipants : 0
                })),
                type: 'bar',
                barWidth: '40%',
                showBackground: true,
                backgroundStyle: { color: 'rgba(243, 244, 246, 0.5)', borderRadius: 6 },
                itemStyle: {
                  borderRadius: [6, 6, 0, 0],
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#f97316' }, // orange-500
                    { offset: 1, color: '#fb923c' }  // orange-400
                  ])
                },
                emphasis: {
                  itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      { offset: 0, color: '#ea580c' },
                      { offset: 1, color: '#f97316' }
                    ])
                  }
                }
              }
            ]
          })
        }
      } catch (error) {
        console.error('Fetch ActiveHot error', error)
      }
    }
    fetchData()
  }, [])

  return (
    <div className="h-full w-full bg-white/80 rounded-xl p-4 shadow-sm backdrop-blur-sm border border-white/50">
      <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
    </div>
  )
}

export default ActiveHot
