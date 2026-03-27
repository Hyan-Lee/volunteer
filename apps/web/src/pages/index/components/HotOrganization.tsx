import React, { useEffect, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { getOrganizations } from '@/api/chats'
import * as echarts from 'echarts'

const HotOrganization: React.FC = () => {
  const [option, setOption] = useState<any>({})

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response: any = await getOrganizations()
        if (response.code === 200) {
          const organizations = response.data
          const sortedData = [...organizations].sort((a: any, b: any) => b.activeUserCount - a.activeUserCount)
          
          setOption({
            backgroundColor: 'transparent',
            title: {
              text: '热门组织排行',
              left: 'left',
              textStyle: {
                color: '#333',
                fontSize: 16,
                fontWeight: 600
              }
            },
            tooltip: {
              trigger: 'axis',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              borderColor: 'transparent',
              borderRadius: 8,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              padding: 12,
              textStyle: { color: '#333' },
              axisPointer: { type: 'none' }, // Remove default shadow
              formatter: (params: any) => {
                const data = params[0].data
                return `
                  <div class="font-bold text-gray-800 mb-2 border-b pb-1">${data.name}</div>
                  <div class="space-y-1 text-xs">
                    <div class="flex justify-between gap-4"><span class="text-gray-500">活跃用户:</span> <span class="font-medium text-emerald-600">${data.activeUserCount}</span></div>
                    <div class="flex justify-between gap-4"><span class="text-gray-500">总用户数:</span> <span class="font-medium text-gray-700">${data.totalUserCount}</span></div>
                    <div class="flex justify-between gap-4"><span class="text-gray-500">活跃率:</span> <span class="font-medium text-blue-500">${(data.activeRate * 100).toFixed(1)}%</span></div>
                  </div>
                `
              }
            },
            grid: {
              top: 70, right: 20, bottom: 40, left: 20, containLabel: true
            },
            xAxis: {
              type: 'category',
              data: sortedData.map((item: any) => item.name),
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
              name: '活跃用户',
              nameTextStyle: { color: '#999', padding: [0, 0, 0, 20] },
              splitLine: {
                lineStyle: { type: 'dashed', color: '#f0f0f0' }
              },
              axisLabel: { color: '#999' }
            },
            series: [
              {
                name: '活跃用户',
                type: 'bar',
                barWidth: '40%',
                data: sortedData.map((item: any) => ({
                  value: item.activeUserCount,
                  name: item.name,
                  activeUserCount: item.activeUserCount,
                  totalUserCount: item.totalUserCount,
                  activeRate: item.activeRate
                })),
                showBackground: true,
                backgroundStyle: { color: 'rgba(243, 244, 246, 0.5)', borderRadius: 6 },
                itemStyle: {
                  borderRadius: [6, 6, 0, 0],
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#10b981' }, // emerald-500
                    { offset: 1, color: '#34d399' }  // emerald-400
                  ])
                },
                emphasis: {
                  itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      { offset: 0, color: '#059669' },
                      { offset: 1, color: '#10b981' }
                    ])
                  }
                }
              }
            ]
          })
        }
      } catch (error) {
        console.error('Fetch HotOrganization error', error)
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

export default HotOrganization
