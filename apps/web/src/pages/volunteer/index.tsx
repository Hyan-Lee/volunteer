import { useState, useEffect } from 'react';
import { getVolunteerStats } from '@/api/volunteer';
import { RefreshCcw, User, CheckCircle, Clock, XCircle, Filter } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface StatsData {
  totalVolunteers: number;
  approvedVolunteers: number;
  pendingVolunteers: number;
  rejectedVolunteers: number;
}

export default function VolunteerStats() {
  const [loading, setLoading] = useState(false);
  const [statsData, setStatsData] = useState<StatsData>({
    totalVolunteers: 0,
    approvedVolunteers: 0,
    pendingVolunteers: 0,
    rejectedVolunteers: 0
  });

  const [query, setQuery] = useState({
    startDate: '',
    endDate: '',
    status: ''
  });

  useEffect(() => {
    fetchStatsData();
  }, []);

  const fetchStatsData = async () => {
    setLoading(true);
    try {
      const params = {
        startDate: query.startDate ? new Date(query.startDate).toISOString() : null,
        endDate: query.endDate ? new Date(query.endDate).toISOString() : null,
        status: query.status || ''
      };
      
      const filteredParams = Object.fromEntries(
        Object.entries(params).filter(([key, v]) => v !== null && v !== '' || key === 'status')
      );

      const res = await getVolunteerStats(filteredParams);
      if (res.code === 200) {
        setStatsData({
          totalVolunteers: res.data?.totalVolunteers || 0,
          approvedVolunteers: res.data?.approvedVolunteers || 0,
          pendingVolunteers: res.data?.pendingVolunteers || 0,
          rejectedVolunteers: res.data?.rejectedVolunteers || 0
        });
      } else {
        toast.error(res.msg || '获取统计数据失败');
      }
    } catch (error: any) {
      console.error('Stats error:', error);
      toast.error(`获取统计数据失败: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchStatsData();
  };

  const handleReset = () => {
    setQuery({
      startDate: '',
      endDate: '',
      status: ''
    });
    setLoading(true);
    getVolunteerStats({ status: '' }).then(res => {
        if (res.code === 200) {
            setStatsData({
                totalVolunteers: res.data?.totalVolunteers || 0,
                approvedVolunteers: res.data?.approvedVolunteers || 0,
                pendingVolunteers: res.data?.pendingVolunteers || 0,
                rejectedVolunteers: res.data?.rejectedVolunteers || 0
              });
        }
        setLoading(false);
    });
  };

  const StatCard = ({ title, value, icon: Icon, color, bgColor, iconColor }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex items-start justify-between">
      <div>
        <div className="text-sm font-medium text-gray-500 mb-1">{title}</div>
        <div className="text-3xl font-bold text-gray-800">{value}</div>
      </div>
      <div className={`p-3 rounded-lg ${bgColor}`}>
        <Icon size={24} className={iconColor} />
      </div>
    </div>
  );

  return (
    <div className="p-6 bg-white/60 rounded-xl shadow-sm backdrop-blur-md">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center">
          <span className="w-1 h-6 bg-blue-500 rounded mr-3"></span>
          志愿者数据看板
        </h1>
        <button 
          onClick={handleRefresh}
          disabled={loading}
          className="flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 hover:text-blue-600 transition-colors shadow-sm disabled:opacity-50"
        >
          <RefreshCcw size={16} className={`mr-2 ${loading ? 'animate-spin' : ''}`} />
          刷新数据
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="志愿者总数" 
          value={statsData.totalVolunteers} 
          icon={User} 
          bgColor="bg-blue-50" 
          iconColor="text-blue-600" 
        />
        <StatCard 
          title="已通过审核" 
          value={statsData.approvedVolunteers} 
          icon={CheckCircle} 
          bgColor="bg-emerald-50" 
          iconColor="text-emerald-600" 
        />
        <StatCard 
          title="待审核申请" 
          value={statsData.pendingVolunteers} 
          icon={Clock} 
          bgColor="bg-amber-50" 
          iconColor="text-amber-600" 
        />
        <StatCard 
          title="已拒绝申请" 
          value={statsData.rejectedVolunteers} 
          icon={XCircle} 
          bgColor="bg-rose-50" 
          iconColor="text-rose-600" 
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
          <Filter size={18} className="text-gray-500" />
          <h3 className="font-medium text-gray-700">数据筛选</h3>
        </div>
        <div className="p-6">
          <div className="flex flex-wrap gap-6 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">开始日期</label>
              <input 
                type="datetime-local" 
                value={query.startDate}
                onChange={(e) => setQuery({...query, startDate: e.target.value})}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
              />
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">结束日期</label>
              <input 
                type="datetime-local" 
                value={query.endDate}
                onChange={(e) => setQuery({...query, endDate: e.target.value})}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
              />
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">审核状态</label>
              <div className="relative">
                <select 
                  value={query.status}
                  onChange={(e) => setQuery({...query, status: e.target.value})}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm appearance-none cursor-pointer"
                >
                  <option value="">全部状态</option>
                  <option value="0">待审核</option>
                  <option value="1">已通过</option>
                  <option value="2">已拒绝</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>
            <div className="flex gap-3 ml-auto">
              <button 
                onClick={handleReset}
                className="px-6 py-2.5 bg-white border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors text-sm font-medium"
              >
                重置
              </button>
              <button 
                onClick={fetchStatsData}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md shadow-blue-200 hover:shadow-blue-300 transition-all text-sm font-medium"
              >
                查询结果
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
