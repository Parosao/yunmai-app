import { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Plus,
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { useAppStore } from '@/store';
import type { Appointment } from '@/types';

const bodyParts = ['头部', '颈部', '胸部', '腹部', '腰部', '四肢', '全身'];
const commonSymptoms = ['疼痛', '胀痛', '刺痛', '酸痛', '麻木', '发热', '畏寒', '乏力', '失眠', '多梦', '头晕', '恶心'];

export function Appointments() {
  const appointments = useAppStore((state: { appointments: Appointment[] }) => state.appointments);
  const addAppointment = useAppStore((state: { addAppointment: (a: Appointment) => void }) => state.addAppointment);
  const updateAppointment = useAppStore((state: { updateAppointment: (id: string, a: Partial<Appointment>) => void }) => state.updateAppointment);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewAppointment, setShowNewAppointment] = useState(false);
  const [selectedDate, setSelectedDate] = useState('2026-01-27');
  
  // 新预约表单
  const [newAppointment, setNewAppointment] = useState({
    patientName: '',
    phone: '',
    gender: 'female' as 'male' | 'female',
    age: 30,
    date: '2026-01-27',
    time: '09:00',
    bodyPart: '',
    symptoms: [] as string[],
    duration: 3,
    description: ''
  });

  const filteredAppointments = appointments.filter(
    (apt: Appointment) =>
      apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.date.includes(searchQuery)
  );

  const todayAppointments = filteredAppointments.filter(
    (apt: Appointment) => apt.date === selectedDate
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-100 text-green-700 border-green-200">已确认</Badge>;
      case 'pending':
        return <Badge className="bg-amber-100 text-amber-700 border-amber-200">待确认</Badge>;
      case 'completed':
        return <Badge className="bg-blue-100 text-blue-700 border-blue-200">已完成</Badge>;
      case 'cancelled':
        return <Badge className="bg-gray-100 text-gray-700 border-gray-200">已取消</Badge>;
      default:
        return null;
    }
  };

  const handleCreateAppointment = () => {
    const patientId = Math.random().toString(36).substr(2, 9);
    const appointment: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      patientId,
      patientName: newAppointment.patientName,
      doctorId: '1',
      doctorName: '张医师',
      date: newAppointment.date,
      time: newAppointment.time,
      status: 'confirmed',
      mainComplaint: {
        bodyPart: newAppointment.bodyPart,
        symptoms: newAppointment.symptoms,
        duration: newAppointment.duration,
        description: newAppointment.description
      }
    };
    addAppointment(appointment);
    setShowNewAppointment(false);
    setNewAppointment({
      patientName: '',
      phone: '',
      gender: 'female',
      age: 30,
      date: '2026-01-27',
      time: '09:00',
      bodyPart: '',
      symptoms: [],
      duration: 3,
      description: ''
    });
  };

  const toggleSymptom = (symptom: string) => {
    setNewAppointment((prev) => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter((s) => s !== symptom)
        : [...prev.symptoms, symptom]
    }));
  };

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">预约挂号</h2>
          <p className="text-gray-500 mt-1">管理患者预约，安排就诊时间</p>
        </div>
        <Dialog open={showNewAppointment} onOpenChange={setShowNewAppointment}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-amber-500 to-red-500 hover:from-amber-600 hover:to-red-600 text-white shadow-md">
              <Plus className="w-4 h-4 mr-2" />
              新建预约
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-auto">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-gray-800">新建预约</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 pt-4">
              {/* 患者信息 */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                  <User className="w-4 h-4 text-amber-500" />
                  患者信息
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">姓名</label>
                    <Input
                      value={newAppointment.patientName}
                      onChange={(e) => setNewAppointment({ ...newAppointment, patientName: e.target.value })}
                      placeholder="请输入患者姓名"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">电话</label>
                    <Input
                      value={newAppointment.phone}
                      onChange={(e) => setNewAppointment({ ...newAppointment, phone: e.target.value })}
                      placeholder="请输入手机号"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">性别</label>
                    <Select
                      value={newAppointment.gender}
                      onValueChange={(v) => setNewAppointment({ ...newAppointment, gender: v as 'male' | 'female' })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="female">女</SelectItem>
                        <SelectItem value="male">男</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">年龄</label>
                    <Input
                      type="number"
                      value={newAppointment.age}
                      onChange={(e) => setNewAppointment({ ...newAppointment, age: parseInt(e.target.value) })}
                    />
                  </div>
                </div>
              </div>

              {/* 预约时间 */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-500" />
                  预约时间
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">日期</label>
                    <Input
                      type="date"
                      value={newAppointment.date}
                      onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">时间</label>
                    <Select
                      value={newAppointment.time}
                      onValueChange={(v) => setNewAppointment({ ...newAppointment, time: v })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
{/* 苔质 */}
<div className="space-y-3">
  <label className="text-sm font-medium text-gray-600">苔质</label>
  <div className="flex flex-wrap gap-2">
    {['薄', '厚', '润', '燥', '滑', '腻'].map((thickness) => (
      <button
        key={thickness}
        onClick={() => setTongueThickness(thickness)}
        className={`px-4 py-2 rounded-lg text-sm transition-all ${
          tongueThickness === thickness
            ? 'bg-amber-500 text-white shadow-md'
            : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
        }`}
      >
        {thickness}
      </button>
    ))}
  </div>
</div>                      <SelectContent>
                        {['09:30', '10:00', '10:30', '11:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00'].map((time) => (
                          <SelectItem key={time} value={time}>{time}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* 主诉问卷 */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-500" />
                  主诉问卷（可选）
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">不适部位</label>
                    <Select
                      value={newAppointment.bodyPart}
                      onValueChange={(v) => setNewAppointment({ ...newAppointment, bodyPart: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="请选择部位" />
                      </SelectTrigger>
                      <SelectContent>
                        {bodyParts.map((part) => (
                          <SelectItem key={part} value={part}>{part}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">主要症状</label>
                    <div className="flex flex-wrap gap-2">
                      {commonSymptoms.map((symptom) => (
                        <button
                          key={symptom}
                          onClick={() => toggleSymptom(symptom)}
                          className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                            newAppointment.symptoms.includes(symptom)
                              ? 'bg-amber-500 text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {symptom}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">
                      持续时间: {newAppointment.duration}天
                    </label>
                    <Slider
                      value={[newAppointment.duration]}
                      onValueChange={(v) => setNewAppointment({ ...newAppointment, duration: v[0] })}
                      min={1}
                      max={30}
                      step={1}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">补充描述</label>
                    <Textarea
                      value={newAppointment.description}
                      onChange={(e) => setNewAppointment({ ...newAppointment, description: e.target.value })}
                      placeholder="请描述症状详情..."
                      rows={3}
                    />
                  </div>
                </div>
              </div>

              <Button
                onClick={handleCreateAppointment}
                className="w-full bg-gradient-to-r from-amber-500 to-red-500 hover:from-amber-600 hover:to-red-600 text-white"
              >
                确认预约
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">今日预约</p>
                <p className="text-2xl font-bold text-gray-800">
                  {todayAppointments.length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">待确认</p>
                <p className="text-2xl font-bold text-amber-600">
                  {todayAppointments.filter((a: Appointment) => a.status === 'pending').length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">已确认</p>
                <p className="text-2xl font-bold text-green-600">
                  {todayAppointments.filter((a: Appointment) => a.status === 'confirmed').length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">已完成</p>
                <p className="text-2xl font-bold text-blue-600">
                  {todayAppointments.filter((a: Appointment) => a.status === 'completed').length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="搜索患者姓名或日期..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="w-full sm:w-40"
        />
      </div>

      {/* 预约列表 */}
      <div className="space-y-4">
        {todayAppointments.length === 0 ? (
          <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
            <CardContent className="p-12 text-center">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">今日暂无预约</p>
            </CardContent>
          </Card>
        ) : (
          todayAppointments.map((appointment: Appointment) => (
            <Card
              key={appointment.id}
              className="bg-white/70 backdrop-blur-sm border-amber-100 hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-lg">
                        {appointment.patientName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-gray-800">{appointment.patientName}</h3>
                        {getStatusBadge(appointment.status)}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {appointment.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {appointment.doctorName}
                        </span>
                        {appointment.mainComplaint && (
                          <span className="flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {appointment.mainComplaint.bodyPart} · {appointment.mainComplaint.symptoms.join('、')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {appointment.status === 'pending' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateAppointment(appointment.id, { status: 'confirmed' })}
                        className="border-green-500 text-green-600 hover:bg-green-50"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-1" />
                        确认
                      </Button>
                    )}
                    {appointment.status === 'confirmed' && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => {
                            window.location.hash = '#/preparation';
                            updateAppointment(appointment.id, { status: 'completed' });
                          }}
                          className="bg-gradient-to-r from-amber-500 to-red-500 text-white"
                        >
                          开始就诊
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateAppointment(appointment.id, { status: 'confirmed' })}
                          className="border-gray-300"
                        >
                          回滚
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
