import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Minus, Sun, Thermometer, Building2, Users, ChevronRight, Save, Info, Check, Zap, DollarSign, Heart, Star, Volume2, Home, Maximize2, X, ArrowLeft } from 'lucide-react';
import { Header } from '@/components/Header';
import { ProgressBar } from '@/components/ProgressBar';
import { RoomCard } from '@/components/RoomCard';
import { useCalculatorStore } from '@/store/calculatorStore';
import { calculateAll } from '@/utils/calculationEngine';
import { saveResult } from '@/utils/storage';
import { provinces as cityProvinces, getCitiesByProvince } from '@/data/cities';
import { Room, UserPriority, UsageScenario, ACEnergyEfficiency } from '@/types';

const steps = ['房屋信息', '房间布局', '建筑参数', '地域气候', '使用习惯', '偏好设置'];

const orientationOptions = [
  { value: 'north', label: '北' },
  { value: 'south', label: '南' },
  { value: 'east', label: '东' },
  { value: 'west', label: '西' },
  { value: 'northeast', label: '东北' },
  { value: 'northwest', label: '西北' },
  { value: 'southeast', label: '东南' },
  { value: 'southwest', label: '西南' },
];

const insulationOptions = [
  { value: 'excellent', label: '优秀', desc: '断桥铝门窗+外墙保温' },
  { value: 'good', label: '良好', desc: '普通双层玻璃+内墙保温' },
  { value: 'average', label: '一般', desc: '单层玻璃+无保温措施' },
  { value: 'poor', label: '较差', desc: '老式窗户+无保温' },
];

const tempPreferenceOptions = [
  { value: 'cool', label: '偏凉', desc: '夏季设定24-25℃' },
  { value: 'comfortable', label: '舒适', desc: '夏季设定26℃' },
  { value: 'warm', label: '偏暖', desc: '夏季设定27-28℃' },
];

const roomNames = ['客厅', '主卧', '次卧', '书房', '儿童房', '老人房', '厨房', '卫生间'];

export function Calculator() {
  const navigate = useNavigate();
  const {
    house,
    rooms,
    family,
    preferences,
    currentStep,
    setHouse,
    addRoom,
    updateRoom,
    removeRoom,
    setFamily,
    setPreferences,
    setCurrentStep,
    setResult,
    reset,
  } = useCalculatorStore();
  
  const [selectedProvince, setSelectedProvince] = useState('');
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  useEffect(() => {
    reset();
    setTimeout(() => setIsLoaded(true), 100);
  }, []);
  
  useEffect(() => {
    if (errorMessage) {
      const timer = setTimeout(() => setErrorMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [errorMessage]);
  
  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const validateStep = (step: number): { isValid: boolean; message: string } => {
    switch (step) {
      case 0:
        if (!house.totalArea || house.totalArea <= 0) {
          return { isValid: false, message: '请输入有效的房屋总面积' };
        }
        return { isValid: true, message: '' };
      case 1:
        if (rooms.length === 0) {
          return { isValid: false, message: '请至少添加一个房间' };
        }
        const hasInvalidRoom = rooms.some(room => !room.area || room.area <= 0);
        if (hasInvalidRoom) {
          return { isValid: false, message: '请确保所有房间面积都有效' };
        }
        return { isValid: true, message: '' };
      case 2:
        if (!house.floorHeight || house.floorHeight <= 0) {
          return { isValid: false, message: '请输入有效的楼层高度' };
        }
        if (!house.insulation) {
          return { isValid: false, message: '请选择保温等级' };
        }
        return { isValid: true, message: '' };
      case 3:
        if (!house.city) {
          return { isValid: false, message: '请选择所在城市' };
        }
        return { isValid: true, message: '' };
      case 4:
        if (!family.members || family.members <= 0) {
          return { isValid: false, message: '请输入有效的家庭人数' };
        }
        if (!family.dailyUsageHours || family.dailyUsageHours <= 0) {
          return { isValid: false, message: '请输入有效的每日使用时长' };
        }
        return { isValid: true, message: '' };
      case 5:
        return { isValid: true, message: '' };
      default:
        return { isValid: true, message: '' };
    }
  };

  const handleNext = () => {
    const validation = validateStep(currentStep);
    if (!validation.isValid) {
      setErrorMessage(validation.message);
      return;
    }
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSubmit = () => {
    for (let step = 0; step < steps.length; step++) {
      const validation = validateStep(step);
      if (!validation.isValid) {
        setErrorMessage(validation.message);
        setCurrentStep(step);
        return;
      }
    }
    
    try {
      const calcResult = calculateAll(rooms, house, family);
      if (!calcResult) {
        throw new Error('测算结果为空');
      }
      setResult(calcResult);
      saveResult(calcResult);
      navigate('/result');
    } catch (error) {
      console.error('测算失败:', error);
      setErrorMessage(`测算失败，请检查输入数据或稍后重试。错误信息: ${error instanceof Error ? error.message : '未知错误'}`);
    }
  };
  
  const handleAddRoom = () => {
    const nextName = roomNames.find((name) => !rooms.some((r) => r.name === name)) || `房间${rooms.length + 1}`;
    addRoom({
      name: nextName,
      area: 15,
      orientation: 'south',
      hasWestSun: false,
      westSunArea: 0,
    });
  };
  
  const handleEditRoom = (room: Room) => {
    setEditingRoom(room);
  };
  
  const handleSaveRoom = () => {
    if (editingRoom) {
      updateRoom(editingRoom.id, editingRoom);
    }
    setEditingRoom(null);
  };
  
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className={`space-y-5 transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="card-elevated">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="font-semibold text-surface-800 text-lg">房屋基本信息</h2>
                  <p className="text-xs text-surface-400">请填写房屋的基本参数</p>
                </div>
              </div>
              
              <div className="space-y-5">
                <div className="relative">
                  <label className="block text-sm font-medium text-surface-600 mb-2">房屋名称</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400">
                      <Home className="w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      value={house.name}
                      onChange={(e) => setHouse({ name: e.target.value })}
                      placeholder="例如：三室两厅"
                      className="input-field pl-12"
                    />
                  </div>
                </div>
                
                <div className="relative">
                  <label className="block text-sm font-medium text-surface-600 mb-2">房屋总面积</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                    <input
                      type="number"
                      value={house.totalArea || ''}
                      onChange={(e) => setHouse({ totalArea: parseFloat(e.target.value) || 0 })}
                      placeholder="请输入房屋总面积"
                      className="input-field pl-12 pr-12"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-surface-400 text-sm font-medium">
                      m²
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-primary-50 to-accent-50/50 rounded-xl p-4 border border-primary-100/50">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center shrink-0">
                      <Info className="w-4 h-4 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary-700">测算提示</p>
                      <p className="text-xs text-primary-600/70 mt-1">
                        房屋总面积是指需要安装空调的所有房间面积之和，准确的面积数据有助于精准匹配合适的空调型号
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 1:
        return (
          <div className={`space-y-5 transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="card-elevated">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-surface-800">房间布局</h2>
                    <p className="text-xs text-surface-400">添加各房间信息</p>
                  </div>
                </div>
                <button
                  onClick={handleAddRoom}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl text-sm font-medium hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
                >
                  <Plus className="w-4 h-4" />
                  添加房间
                </button>
              </div>
              
              {rooms.length === 0 ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-surface-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Building2 className="w-8 h-8 text-surface-300" />
                  </div>
                  <p className="text-surface-500 font-medium">还没有添加房间</p>
                  <p className="text-sm text-surface-400 mt-1">点击上方按钮添加房间</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {rooms.map((room) => (
                    <RoomCard
                      key={room.id}
                      room={room}
                      onEdit={handleEditRoom}
                      onDelete={removeRoom}
                    />
                  ))}
                </div>
              )}
            </div>
            
            {editingRoom && (
              <div className="card-elevated border-primary-200 shadow-medium animate-scale-in-fast">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-surface-800">编辑房间信息</h3>
                  <button
                    onClick={() => setEditingRoom(null)}
                    className="btn-icon"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-surface-600 mb-1.5">房间名称</label>
                    <input
                      type="text"
                      value={editingRoom.name}
                      onChange={(e) => setEditingRoom({ ...editingRoom, name: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-600 mb-1.5">面积 (m²)</label>
                    <input
                      type="number"
                      value={editingRoom.area}
                      onChange={(e) => setEditingRoom({ ...editingRoom, area: parseFloat(e.target.value) || 0 })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-600 mb-2">朝向</label>
                    <div className="grid grid-cols-4 gap-2">
                      {orientationOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setEditingRoom({ ...editingRoom, orientation: option.value as Room['orientation'] })}
                          className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                            editingRoom.orientation === option.value
                              ? 'bg-primary-600 text-white shadow-md'
                              : 'bg-surface-50 text-surface-600 hover:bg-surface-100'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-surface-50 rounded-xl">
                    <span className="text-sm font-medium text-surface-600">西晒情况</span>
                    <button
                      onClick={() => setEditingRoom({ ...editingRoom, hasWestSun: !editingRoom.hasWestSun })}
                      className={`relative w-14 h-7 rounded-full transition-all ${
                        editingRoom.hasWestSun ? 'bg-warning-500 shadow-md' : 'bg-surface-300'
                      }`}
                    >
                      <span
                        className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all shadow-sm ${
                          editingRoom.hasWestSun ? 'translate-x-8' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                  {editingRoom.hasWestSun && (
                    <div>
                      <label className="block text-sm font-medium text-surface-600 mb-1.5">西晒面积 (m²)</label>
                      <input
                        type="number"
                        value={editingRoom.westSunArea}
                        onChange={(e) => setEditingRoom({ ...editingRoom, westSunArea: parseFloat(e.target.value) || 0 })}
                        className="input-field"
                      />
                    </div>
                  )}
                </div>
                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => setEditingRoom(null)}
                    className="flex-1 btn-secondary"
                  >
                    取消
                  </button>
                  <button
                    onClick={handleSaveRoom}
                    className="flex-1 btn-primary"
                  >
                    保存
                  </button>
                </div>
              </div>
            )}
          </div>
        );
        
      case 2:
        return (
          <div className={`space-y-5 transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="card-elevated">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                  <Thermometer className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-surface-800">建筑参数</h2>
                  <p className="text-xs text-surface-400">房屋结构相关参数</p>
                </div>
              </div>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-surface-600 mb-1.5">房屋层高 (米)</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setHouse({ floorHeight: Math.max(2.4, house.floorHeight - 0.1) })}
                      className="btn-icon"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <input
                      type="number"
                      step="0.1"
                      value={house.floorHeight}
                      onChange={(e) => setHouse({ floorHeight: parseFloat(e.target.value) || 2.8 })}
                      className="flex-1 input-field text-center font-semibold text-surface-800"
                    />
                    <button
                      onClick={() => setHouse({ floorHeight: Math.min(4.0, house.floorHeight + 0.1) })}
                      className="btn-icon"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-surface-600 mb-2">房屋保温情况</label>
                  <div className="space-y-2.5">
                    {insulationOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setHouse({ insulation: option.value as 'excellent' | 'good' | 'average' | 'poor' })}
                        className={`w-full p-4 rounded-xl text-left transition-all ${
                          house.insulation === option.value
                            ? 'bg-primary-50 border-2 border-primary-500 shadow-md'
                            : 'bg-surface-50 border-2 border-transparent hover:bg-surface-100'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-surface-800">{option.label}</span>
                          {house.insulation === option.value && (
                            <Check className="w-5 h-5 text-primary-500" />
                          )}
                        </div>
                        <div className="text-sm text-surface-500 mt-0.5">{option.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50/30 rounded-xl p-4 border border-primary-100/50">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <p className="text-sm text-primary-700/80">
                  保温效果越好，空调负荷越小，越省电
                </p>
              </div>
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className={`space-y-5 transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="card-elevated">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-warning-100 flex items-center justify-center">
                  <Sun className="w-5 h-5 text-warning-500" />
                </div>
                <div>
                  <h2 className="font-semibold text-surface-800">地域气候</h2>
                  <p className="text-xs text-surface-400">选择您所在的城市</p>
                </div>
              </div>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-surface-600 mb-2">选择省份</label>
                  <div className="grid grid-cols-3 gap-2">
                    {cityProvinces.slice(0, 15).map((province) => (
                      <button
                        key={province.provinceId}
                        onClick={() => setSelectedProvince(province.provinceName)}
                        className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                          selectedProvince === province.provinceName
                            ? 'bg-primary-600 text-white shadow-md'
                            : 'bg-surface-50 text-surface-600 hover:bg-surface-100'
                        }`}
                      >
                        {province.provinceName}
                      </button>
                    ))}
                  </div>
                  {cityProvinces.length > 15 && (
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {cityProvinces.slice(15).map((province) => (
                        <button
                          key={province.provinceId}
                          onClick={() => setSelectedProvince(province.provinceName)}
                          className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                            selectedProvince === province.provinceName
                              ? 'bg-primary-600 text-white shadow-md'
                              : 'bg-surface-50 text-surface-600 hover:bg-surface-100'
                          }`}
                        >
                          {province.provinceName}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                
                {selectedProvince && (
                  <div className="animate-fade-in-fast">
                    <label className="block text-sm font-medium text-surface-600 mb-2">选择城市</label>
                    <div className="grid grid-cols-3 gap-2">
                      {getCitiesByProvince(selectedProvince)
                        .sort((a, b) => {
                          if (a.isCapital && !b.isCapital) return -1;
                          if (!a.isCapital && b.isCapital) return 1;
                          return a.cityName.localeCompare(b.cityName, 'zh-CN');
                        })
                        .map((city) => (
                          <button
                            key={city.cityId}
                            onClick={() => {
                              setHouse({ city: city.cityName });
                            }}
                            className={`py-2.5 rounded-xl text-sm font-medium transition-all relative ${
                              house.city === city.cityName
                                ? 'bg-primary-600 text-white shadow-md'
                                : city.isCapital
                                ? 'bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-200'
                                : 'bg-surface-50 text-surface-600 hover:bg-surface-100'
                            }`}
                          >
                            {city.cityName}
                            {city.isCapital && !city.isMunicipality && (
                              <span className="ml-1 text-xs bg-primary-200 text-primary-700 px-1 rounded">省会</span>
                            )}
                            {city.isMunicipality && (
                              <span className="ml-1 text-xs bg-primary-200 text-primary-700 px-1 rounded">直辖市</span>
                            )}
                            {city.isSpecialZone && (
                              <span className="ml-1 text-xs bg-accent-200 text-accent-700 px-1 rounded">特区</span>
                            )}
                          </button>
                        ))}
                    </div>
                  </div>
                )}
                
                {house.city && (
                  <div className="bg-gradient-to-r from-accent-50 to-accent-100/50 rounded-xl p-4 border border-accent-200">
                    <div className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-accent-500" />
                      <p className="text-sm font-medium text-accent-700">已选择：{house.city}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50/30 rounded-xl p-4 border border-primary-100/50">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <p className="text-sm text-primary-700/80">
                  不同地区的气候差异会影响空调选型，我们会根据您所在城市自动加载气候数据
                </p>
              </div>
            </div>
          </div>
        );
        
      case 4:
        return (
          <div className={`space-y-5 transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="card-elevated">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-surface-800">使用习惯</h2>
                  <p className="text-xs text-surface-400">您的生活习惯设置</p>
                </div>
              </div>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-surface-600 mb-1.5">家庭成员人数</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setFamily({ members: Math.max(1, family.members - 1) })}
                      className="btn-icon"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <input
                      type="number"
                      value={family.members}
                      onChange={(e) => setFamily({ members: parseInt(e.target.value) || 3 })}
                      className="flex-1 input-field text-center font-semibold text-surface-800"
                    />
                    <button
                      onClick={() => setFamily({ members: Math.min(10, family.members + 1) })}
                      className="btn-icon"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-surface-600 mb-1.5">日均使用时间 (小时)</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setFamily({ dailyUsageHours: Math.max(1, family.dailyUsageHours - 1) })}
                      className="btn-icon"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <input
                      type="number"
                      value={family.dailyUsageHours}
                      onChange={(e) => setFamily({ dailyUsageHours: parseInt(e.target.value) || 8 })}
                      className="flex-1 input-field text-center font-semibold text-surface-800"
                    />
                    <button
                      onClick={() => setFamily({ dailyUsageHours: Math.min(24, family.dailyUsageHours + 1) })}
                      className="btn-icon"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-surface-600 mb-2">温度偏好</label>
                  <div className="space-y-2.5">
                    {tempPreferenceOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setFamily({ tempPreference: option.value as 'cool' | 'comfortable' | 'warm' })}
                        className={`w-full p-4 rounded-xl text-left transition-all ${
                          family.tempPreference === option.value
                            ? 'bg-primary-50 border-2 border-primary-500 shadow-md'
                            : 'bg-surface-50 border-2 border-transparent hover:bg-surface-100'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-surface-800">{option.label}</span>
                          {family.tempPreference === option.value && (
                            <Check className="w-5 h-5 text-primary-500" />
                          )}
                        </div>
                        <div className="text-sm text-surface-500 mt-0.5">{option.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50/30 rounded-xl p-4 border border-primary-100/50">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <p className="text-sm text-primary-700/80">
                  温度偏好会影响热负荷计算，偏凉设定需要更大的制冷量
                </p>
              </div>
            </div>
          </div>
        );
        
      case 5:
        return (
          <div className={`space-y-5 transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="card-elevated">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                  <Star className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-surface-800">智能推荐偏好</h2>
                  <p className="text-xs text-surface-400">设置您的选型偏好，我们将为您智能推荐</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-surface-600 mb-2">预算范围 (元)</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-surface-400 mb-1">最低预算</label>
                      <input
                        type="number"
                        value={preferences.budgetMin || ''}
                        onChange={(e) => setPreferences({ budgetMin: parseInt(e.target.value) || 0 })}
                        placeholder="不限"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-surface-400 mb-1">最高预算</label>
                      <input
                        type="number"
                        value={preferences.budgetMax || ''}
                        onChange={(e) => setPreferences({ budgetMax: parseInt(e.target.value) || 100000 })}
                        placeholder="不限"
                        className="input-field"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-surface-600 mb-2">最低能效要求</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: '1', label: '一级', desc: '最节能' },
                      { value: '2', label: '二级', desc: '较节能' },
                      { value: '3', label: '三级', desc: '基础' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setPreferences({ minEnergyEfficiency: option.value as ACEnergyEfficiency })}
                        className={`py-3 rounded-xl text-center transition-all ${
                          preferences.minEnergyEfficiency === option.value
                            ? 'bg-primary-600 text-white shadow-md'
                            : 'bg-surface-50 text-surface-600 hover:bg-surface-100'
                        }`}
                      >
                        <div className="font-medium">{option.label}能效</div>
                        <div className="text-xs opacity-80">{option.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-surface-600 mb-2">选型优先级</label>
                  <div className="space-y-2">
                    {[
                      { value: 'efficiency', label: '节能优先', icon: Zap, desc: '注重能效和长期省电' },
                      { value: 'price', label: '价格优先', icon: DollarSign, desc: '追求高性价比' },
                      { value: 'comfort', label: '舒适优先', icon: Heart, desc: '注重舒适度和体验' },
                      { value: 'brand', label: '品牌优先', icon: Star, desc: '信赖知名品牌' },
                      { value: 'quiet', label: '静音优先', icon: Volume2, desc: '注重低噪音运行' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setPreferences({ priority: option.value as UserPriority })}
                        className={`w-full p-3 rounded-xl text-left transition-all flex items-center gap-3 ${
                          preferences.priority === option.value
                            ? 'bg-primary-50 border-2 border-primary-500 shadow-md'
                            : 'bg-surface-50 border-2 border-transparent hover:bg-surface-100'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          preferences.priority === option.value ? 'bg-primary-100' : 'bg-surface-200'
                        }`}>
                          <option.icon className={`w-5 h-5 ${preferences.priority === option.value ? 'text-primary-600' : 'text-surface-500'}`} />
                        </div>
                        <div>
                          <div className="font-medium text-surface-800">{option.label}</div>
                          <div className="text-xs text-surface-500">{option.desc}</div>
                        </div>
                        {preferences.priority === option.value && (
                          <Check className="w-5 h-5 text-primary-500 ml-auto" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-surface-600 mb-2">使用场景</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { value: 'home', label: '居家' },
                      { value: 'bedroom', label: '卧室' },
                      { value: 'livingroom', label: '客厅' },
                      { value: 'office', label: '办公' },
                      { value: 'commercial', label: '商用' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          const current = preferences.scenarios;
                          const newScenarios = current.includes(option.value as UsageScenario)
                            ? current.filter(s => s !== option.value)
                            : [...current, option.value as UsageScenario];
                          setPreferences({ scenarios: newScenarios });
                        }}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          preferences.scenarios.includes(option.value as UsageScenario)
                            ? 'bg-primary-600 text-white shadow-md'
                            : 'bg-surface-50 text-surface-600 hover:bg-surface-100'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50/30 rounded-xl p-4 border border-primary-100/50">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <p className="text-sm text-primary-700/80">
                  您的偏好设置将影响智能推荐结果，系统会根据您的选择优先推荐符合要求的机型
                </p>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50/30 via-white to-slate-50/20">
      <Header title="空调选型测算" showBack />
      <ProgressBar current={currentStep} total={steps.length} steps={steps} />
      
      <main className="max-w-lg mx-auto px-4 py-6 pb-24">
        {errorMessage && (
          <div className="mb-4 p-4 bg-danger-50 border border-danger-200 rounded-xl flex items-center gap-3 animate-fade-in-fast">
            <div className="w-8 h-8 rounded-full bg-danger-100 flex items-center justify-center shrink-0">
              <Info className="w-4 h-4 text-danger-600" />
            </div>
            <span className="text-sm text-danger-700">{errorMessage}</span>
          </div>
        )}
        
        {renderStepContent()}
      </main>
      
      <div className="fixed bottom-0 left-0 right-0 glass-effect border-t border-surface-200/50 p-4 max-w-lg mx-auto">
        <div className="flex gap-3">
          {currentStep > 0 && (
            <button
              onClick={handlePrev}
              className="flex-1 btn-secondary flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              上一步
            </button>
          )}
          {currentStep < steps.length - 1 ? (
            <button
              onClick={handleNext}
              className="flex-1 btn-primary flex items-center justify-center gap-2"
            >
              下一步
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-accent-500 to-accent-600 text-white font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              完成测算
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
