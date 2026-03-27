import React, { useEffect, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { getActivityStatistics } from '@/api/chats'
import dayjs from 'dayjs'
import * as echarts from 'echarts'

const WeekActive: React.FC = () => {
  const [option, setOption] = useState<any>({})
  const [timeRange, setTimeRange] = useState('7')

  const getDateRange = () => {
    const days = parseInt(timeRange)
    const endDate = dayjs().format('YYYY-MM-DD')
    const startDate = dayjs().subtract(days - 1, 'day').format('YYYY-MM-DD')
    return { startDate, endDate }
  }

  const fetchData = async () => {
    try {
      const { startDate, endDate } = getDateRange()
      const diffDays = dayjs(endDate).diff(dayjs(startDate), 'day') + 1
      
      const params = {
        startDate,
        endDate,
        timeRange: `${diffDays}天`
      }

      const response: any = await getActivityStatistics(params)
      if (response.code === 200) {
        const { dates, counts } = response.data
        setOption({
          backgroundColor: 'transparent',
          title: {
            text: '活动趋势统计',
            left: 'left',
            textStyle: {
              color: '#333',
              fontSize: 16,
              fontWeight: 600
            }
          },
          tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            borderColor: '#eee',
            borderWidth: 1,
            textStyle: { color: '#333' },
            formatter: (params: any) => {
              const date = params[0].axisValue
              const count = params[0].data
              return `<div class="font-bold mb-1">${date}</div>
                      <div class="flex items-center">
                        <span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:${params[0].color}"></span>
                        活动数: <span class="font-bold ml-1">${count}</span>
                      </div>`
            }
          },
          grid: {
            top: 70, right: 20, bottom: 40, left: 50, containLabel: true
          },
          xAxis: {
            type: 'category',
            boundaryGap: false,
            data: dates,
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: '#666', margin: 15 }
          },
          yAxis: {
            type: 'value',
            name: '活动数量',
            nameTextStyle: { color: '#999', padding: [0, 0, 0, 20] },
            splitLine: {
              lineStyle: { type: 'dashed', color: '#eee' }
            },
            axisLabel: { color: '#666' }
          },
          series: [
            {
              name: '活动数',
              type: 'line',
              data: counts,
              smooth: true,
              symbol: 'circle',
              symbolSize: 8,
              showSymbol: false,
              itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: '#6366f1' }, // Indigo-500
                  { offset: 1, color: '#8b5cf6' }  // Violet-500
                ]),
                borderColor: '#fff',
                borderWidth: 2,
                shadowColor: 'rgba(99, 102, 241, 0.3)',
                shadowBlur: 10
              },
              lineStyle: {
                width: 4,
                color: {
                  type: 'linear',
                  x: 0, y: 0, x2: 1, y2: 0,
                  colorStops: [
                    { offset: 0, color: '#6366f1' },
                    { offset: 1, color: '#8b5cf6' }
                  ]
                },
                shadowColor: 'rgba(99, 102, 241, 0.3)',
                shadowBlur: 10,
                shadowOffsetY: 5
              },
              areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: 'rgba(99, 102, 241, 0.4)' },
                  { offset: 1, color: 'rgba(139, 92, 246, 0.05)' }
                ])
              }
            }
          ]
        })
      }
    } catch (error) {
      console.error('Fetch WeekActive error', error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [timeRange])

  return (
    <div className="flex flex-col h-full relative bg-white/80 rounded-xl p-4 shadow-sm backdrop-blur-sm border border-white/50">
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        {['7', '30'].map(range => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-300 ${
              timeRange === range 
                ? 'bg-indigo-500 text-white shadow-md shadow-indigo-200' 
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            近{range}天
          </button>
        ))}
      </div>
      <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
    </div>
  )
}

export default WeekActive
