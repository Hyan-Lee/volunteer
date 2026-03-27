import React, { useEffect, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import 'echarts-wordcloud'
import { getActivityCategories } from '@/api/chats'
import ActiveHot from './components/ActiveHot'
import HotOrganization from './components/HotOrganization'
import WeekActive from './components/WeekActive'

const Index: React.FC = () => {
  const [wordCloudOption, setWordCloudOption] = useState<any>({})

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response: any = await getActivityCategories()
        if (response.code === 200 && Array.isArray(response.data)) {
          const data = response.data.map((item: any) => ({
            name: item.category_name.substring(0, 20),
            value: Math.max(0, item.activity_count)
          }))

          setWordCloudOption({
            backgroundColor: 'rgba(255, 255, 255, 0.5)',
            title: {
              text: '活动分类统计词云',
              left: 'center',
              textStyle: { fontSize: 18, fontWeight: 'bold' }
            },
            tooltip: {
              show: true,
              formatter: (params: any) => `${params.name}<br/>活动数量: ${params.value}`
            },
            series: [{
              type: 'wordCloud',
              shape: 'circle',
              left: 'center',
              top: 'center',
              width: '90%',
              height: '90%',
              sizeRange: [12, 60],
              rotationRange: [-90, 90],
              rotationStep: 45,
              gridSize: 8,
              drawOutOfBound: false,
              textStyle: {
                fontFamily: 'sans-serif',
                fontWeight: 'bold',
                color: () => {
                  return 'rgb(' + [
                    Math.round(Math.random() * 160),
                    Math.round(Math.random() * 160),
                    Math.round(Math.random() * 160)
                  ].join(',') + ')';
                }
              },
              emphasis: {
                focus: 'self',
                textStyle: { shadowBlur: 10, shadowColor: '#333' }
              },
              data: data
            }]
          })
        }
      } catch (error) {
        console.error('Fetch Categories error', error)
      }
    }
    fetchCategories()
  }, [])

  return (
    <div className="h-full flex flex-col gap-4 overflow-hidden">
      {/* Top Row */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 min-h-0">
        <div className="bg-white/80 rounded-lg shadow-sm p-4 relative overflow-hidden">
          <ReactECharts option={wordCloudOption} style={{ height: '100%', width: '100%' }} />
        </div>
        <div className="bg-white/80 rounded-lg shadow-sm p-4 relative overflow-hidden">
          <ActiveHot />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 min-h-0">
        <div className="bg-white/80 rounded-lg shadow-sm p-4 relative overflow-hidden">
          <HotOrganization />
        </div>
        <div className="bg-white/80 rounded-lg shadow-sm p-4 relative overflow-hidden">
          <WeekActive />
        </div>
      </div>
    </div>
  )
}

export default Index
