import { useState, useEffect } from 'react';
import { 
  queryAllActivitysApi, 
  queryInfoApi, 
  addApi, 
  updateApi, 
  deleteApi 
} from '@/api/activity';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface ActivityCategory {
  categoryId: string;
  name: string;
  description: string;
  createTime: string;
  updateTime: string;
}

export default function ActivityCategoryManagement() {
  const [categories, setCategories] = useState<ActivityCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchId, setSearchId] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('新增活动分类');
  const [formData, setFormData] = useState({
    categoryId: '',
    name: '',
    description: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (searchId) {
        const res = await queryInfoApi(searchId);
        if (res.code === 200) {
          setCategories(res.data ? [res.data] : []);
        } else {
          toast.error(res.msg || '未找到对应分类');
          setCategories([]);
        }
      } else {
        const res = await queryAllActivitysApi();
        if (res.code === 200) {
          setCategories(res.data || []);
        } else {
          toast.error(res.msg || '获取分类列表失败');
        }
      }
    } catch (error) {
      console.error('Fetch error:', error);
      toast.error('获取数据失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchData();
  };

  const handleClear = () => {
    setSearchId('');
    // Need to trigger fetch with empty id, similar to active page logic
    setLoading(true);
    queryAllActivitysApi().then(res => {
        if (res.code === 200) {
            setCategories(res.data || []);
        }
        setLoading(false);
    });
  };

  const handleOpenAdd = () => {
    setModalTitle('新增活动分类');
    setFormData({ categoryId: '', name: '', description: '' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (category: ActivityCategory) => {
    setModalTitle('编辑活动分类');
    setFormData({
      categoryId: category.categoryId,
      name: category.name,
      description: category.description
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!formData.name || formData.name.length < 2 || formData.name.length > 10) {
      toast.error('分类名称长度需在2到10个字符之间');
      return;
    }
    if (!formData.description || formData.description.length < 10) {
      toast.error('分类描述不可少于10字');
      return;
    }

    try {
      const now = new Date().toISOString();
      const data = {
        name: formData.name,
        description: formData.description,
        createTime: now,
        updateTime: now
      };

      let res;
      if (formData.categoryId) {
        res = await updateApi({ ...data, categoryId: formData.categoryId });
      } else {
        res = await addApi(data);
      }

      if (res.code === 200) {
        toast.success('保存成功');
        setIsModalOpen(false);
        fetchData();
      } else {
        toast.error(res.msg || '保存失败');
      }
    } catch (error) {
      console.error(error);
      toast.error('保存异常');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('此操作将永久删除该活动分类, 是否继续?')) return;

    try {
      const res = await deleteApi(id);
      if (res.code === 200) {
        toast.success('删除成功');
        fetchData();
      } else {
        toast.error(res.msg || '删除失败');
      }
    } catch (error) {
      toast.error('删除异常');
    }
  };

  return (
    <div className="p-6 bg-white/60 rounded-lg shadow-sm">
      <h1 className="text-xl font-medium text-gray-700 mb-6">活动分类管理</h1>

      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <input 
            type="text" 
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="请输入活动分类ID"
            className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
          />
          <button 
            onClick={handleSearch}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            查询
          </button>
          <button 
            onClick={handleClear}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
          >
            清空
          </button>
        </div>
        
        <button 
          onClick={handleOpenAdd}
          className="flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          <Plus size={16} className="mr-2" />
          新增活动分类
        </button>
      </div>

      <div className="overflow-x-auto bg-white/50 rounded-lg border border-gray-200">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50/50">
            <tr>
              <th className="px-6 py-3 border-b">活动分类ID</th>
              <th className="px-6 py-3 border-b">活动分类名称</th>
              <th className="px-6 py-3 border-b">活动分类描述</th>
              <th className="px-6 py-3 border-b">创建时间</th>
              <th className="px-6 py-3 border-b">更新时间</th>
              <th className="px-6 py-3 border-b text-center">操作</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center">加载中...</td>
              </tr>
            ) : categories.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center">暂无数据</td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category.categoryId} className="bg-white/30 border-b hover:bg-white/50">
                  <td className="px-6 py-4">{category.categoryId}</td>
                  <td className="px-6 py-4">{category.name}</td>
                  <td className="px-6 py-4 max-w-xs truncate" title={category.description}>{category.description}</td>
                  <td className="px-6 py-4">{category.createTime ? new Date(category.createTime).toLocaleString() : '-'}</td>
                  <td className="px-6 py-4">{category.updateTime ? new Date(category.updateTime).toLocaleString() : '-'}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => handleOpenEdit(category)}
                        className="flex items-center px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                      >
                        <Edit2 size={12} className="mr-1" /> 编辑
                      </button>
                      <button 
                        onClick={() => handleDelete(category.categoryId)}
                        className="flex items-center px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700"
                      >
                        <Trash2 size={12} className="mr-1" /> 删除
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[500px]">
            <h2 className="text-lg font-medium mb-4">{modalTitle}</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">分类名称</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入活动分类名称"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">分类描述</label>
                <textarea 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="请输入活动分类描述（至少10个字）"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
              >
                取消
              </button>
              <button 
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
