import { useState, useEffect } from 'react';
import { 
  getFeedbackListApi, 
  getFeedbackPageApi, 
  getFeedbackDetailApi 
} from '@/api/feedback';
import { Search, RotateCcw } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Feedback {
  feedbackId: string;
  volunteerId: string;
  activityId: string;
  feedbackText: string;
  rating: number;
  createTime: string;
}

export default function FeedbackManagement() {
  const [loading, setLoading] = useState(false);
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  const [searchForm, setSearchForm] = useState({
    feedbackText: '',
    rating: ''
  });

  useEffect(() => {
    fetchFeedbackList();
  }, [currentPage, pageSize]);

  const fetchFeedbackList = async () => {
    setLoading(true);
    try {
      const params: any = {
        page: currentPage,
        size: pageSize
      };

      let res;
      if (searchForm.rating && !searchForm.feedbackText) {
        params.rating = Number(searchForm.rating);
        res = await getFeedbackDetailApi(params);
      } else if (searchForm.feedbackText) {
        params.keyword = searchForm.feedbackText;
        if (searchForm.rating) {
          params.rating = Number(searchForm.rating);
        }
        res = await getFeedbackPageApi(params);
      } else {
        res = await getFeedbackListApi(params);
      }

      if (res?.code === 200) {
        setFeedbackList(res.data?.records || res.data?.list || res.data || []);
        setTotal(res.data?.total || res.total || 0);
      } else {
        toast.error(res?.msg || '获取数据成功，但数据为空');
        if (res?.code === 200 && !res.data) {
             setFeedbackList([]);
             setTotal(0);
        }
      }
    } catch (error: any) {
      console.error('API Error:', error);
      toast.error(`请求失败: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setCurrentPage(1);
    fetchFeedbackList();
  };

  const handleReset = () => {
    setSearchForm({
      feedbackText: '',
      rating: ''
    });
    setCurrentPage(1);
    // Need to wait for state update or pass empty params. 
    // Since fetchFeedbackList uses state, we can just call it in next render or pass params.
    // But simplified approach: just reset state and let user click search or use effect.
    // The Vue code calls fetchFeedbackList immediately after reset.
    // To achieve this in React, we can extract the fetch logic to accept params, or just use a timeout.
    // Let's just set state and trigger a fetch manually with cleared values for now.
    setLoading(true);
    getFeedbackListApi({ page: 1, size: pageSize }).then(res => {
        if (res?.code === 200) {
            setFeedbackList(res.data?.records || res.data?.list || res.data || []);
            setTotal(res.data?.total || res.total || 0);
        }
        setLoading(false);
    });
  };

  const formatRating = (rating: number) => {
    return '⭐'.repeat(rating);
  };

  return (
    <div className="p-6 bg-white/60 rounded-lg shadow-sm">
      <h1 className="text-xl font-medium text-gray-700 mb-6">活动反馈</h1>

      <div className="bg-white/50 p-4 rounded-lg mb-6 border border-gray-200">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">反馈内容</label>
            <input 
              type="text" 
              value={searchForm.feedbackText}
              onChange={(e) => setSearchForm({...searchForm, feedbackText: e.target.value})}
              placeholder="反馈内容关键词"
              className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">评分</label>
            <select 
              value={searchForm.rating}
              onChange={(e) => setSearchForm({...searchForm, rating: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-32 bg-white"
            >
              <option value="">评分筛选</option>
              <option value="1">⭐</option>
              <option value="2">⭐⭐</option>
              <option value="3">⭐⭐⭐</option>
              <option value="4">⭐⭐⭐⭐</option>
              <option value="5">⭐⭐⭐⭐⭐</option>
            </select>
          </div>
          <div className="flex gap-2 ml-auto">
            <button 
              onClick={handleSearch}
              className="flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              <Search size={16} className="mr-2" />
              搜索
            </button>
            <button 
              onClick={handleReset}
              className="flex items-center px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
            >
              <RotateCcw size={16} className="mr-2" />
              重置
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto bg-white/50 rounded-lg border border-gray-200">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50/50">
            <tr>
              <th className="px-6 py-3 border-b text-center">反馈ID</th>
              <th className="px-6 py-3 border-b text-center">志愿者ID</th>
              <th className="px-6 py-3 border-b text-center">活动ID</th>
              <th className="px-6 py-3 border-b">反馈内容</th>
              <th className="px-6 py-3 border-b text-center">评分</th>
              <th className="px-6 py-3 border-b">创建时间</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center">加载中...</td>
              </tr>
            ) : feedbackList.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center">暂无数据</td>
              </tr>
            ) : (
              feedbackList.map((item) => (
                <tr key={item.feedbackId} className="bg-white/30 border-b hover:bg-white/50">
                  <td className="px-6 py-4 text-center">{item.feedbackId}</td>
                  <td className="px-6 py-4 text-center">{item.volunteerId}</td>
                  <td className="px-6 py-4 text-center">{item.activityId}</td>
                  <td className="px-6 py-4 max-w-xs truncate" title={item.feedbackText}>{item.feedbackText}</td>
                  <td className="px-6 py-4 text-center text-yellow-500">{formatRating(item.rating)}</td>
                  <td className="px-6 py-4">{item.createTime ? new Date(item.createTime).toLocaleString() : '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mt-4 gap-2">
        <button 
          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50"
        >
          上一页
        </button>
        <span className="px-3 py-1 text-gray-600">
          第 {currentPage} 页
        </span>
        <button 
          onClick={() => setCurrentPage(prev => prev + 1)}
          disabled={feedbackList.length < pageSize} // Simple check, ideally check against total
          className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50"
        >
          下一页
        </button>
      </div>
    </div>
  );
}
