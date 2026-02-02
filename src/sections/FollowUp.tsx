import { useState } from 'react';
import { 
  MessageSquare, 
  Calendar, 
  TrendingUp, 
  AlertCircle,
  CheckCircle2,
  Clock,
  Send,
  Plus,
  Bell
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { useAppStore } from '@/store';
import type { Appointment } from '@/types';

// 示例随访数据
const sampleFollowUps = [
  {
    id: '1',
    patientName: '王女士',
    date: '2026-01-27',
    indicators: [
      { name: '腹胀程度', type: 'scale', value: 3 },
      { name: '入睡难易', type: 'scale', value: 2 },
      { name: '脚凉与否', type: 'boolean', value: true }
    ],
    status: 'completed'
  },
  {
    id: '2',
    patientName: '陈先生',
    date: '2026-01-27',
    indicators: [
      { name: '头痛频率', type: 'scale', value: 4 },
      { name: '睡眠质量', type: 'scale', value: 2 },
      { name: '情绪状态', type: 'scale', value: 3 }
    ],
    status: 'pending'
  }
];

// 随访指标模板
const indicatorTemplates = [
  { name: '腹胀程度', type: 'scale' },
  { name: '入睡难易', type: 'scale' },
  { name: '脚凉与否', type: 'boolean' },
  { name: '食欲变化', type: 'scale' },
  { name: '大便情况', type: 'scale' },
  { name: '疲劳程度', type: 'scale' },
  { name: '情绪状态', type: 'scale' },
  { name: '腰酸程度', type: 'scale' }
];

export function FollowUp() {
  const appointments = useAppStore((state: { appointments: Appointment[] }) => state.appointments);
  
  const [activeTab, setActiveTab] = useState('active');
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>([]);
  const [schedule, setSchedule] = useState({ day2: true, day5: true, day14: true });
  const [showNewFollowUp, setShowNewFollowUp] = useState(false);

  const todayAppointments = appointments.filter((a: Appointment) => a.date === '2026-01-27');

  const toggleIndicator = (name: string) => {
    setSelectedIndicators((prev) =>
      prev.includes(name)
        ? prev.filter((n) => n !== name)
        : [...prev, name]
    );
  };

  const createFollowUp = () => {
    setShowNewFollowUp(false);
    setSelectedIndicators([]);
    setSchedule({ day2: true, day5: true, day14: true });
  };

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">随访管理</h2>
          <p className="text-gray-500 mt-1">个性化随访计划，追踪治疗效果</p>
        </div>
        <Button 
          onClick={() => setShowNewFollowUp(true)}
          className="bg-gradient-to-r from-amber-500 to-red-500 text-white gap-2"
        >
          <Plus className="w-4 h-4" />
          新建随访
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">今日随访</p>
                <p className="text-2xl font-bold text-gray-800">3</p>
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
                <p className="text-sm text-gray-500">待回复</p>
                <p className="text-2xl font-bold text-amber-600">2</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">已完成</p>
                <p className="text-2xl font-bold text-green-600">1</p>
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
                <p className="text-sm text-gray-500">异常提醒</p>
                <p className="text-2xl font-bold text-red-600">0</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-white/70">
          <TabsTrigger value="active" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white gap-2">
            <Clock className="w-4 h-4" />
            进行中
          </TabsTrigger>
          <TabsTrigger value="completed" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white gap-2">
            <CheckCircle2 className="w-4 h-4" />
            已完成
          </TabsTrigger>
          <TabsTrigger value="templates" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white gap-2">
            <MessageSquare className="w-4 h-4" />
            指标模板
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-4 space-y-4">
          {sampleFollowUps.filter((f) => f.status === 'pending').map((followUp) => (
            <Card key={followUp.id} className="bg-white/70 backdrop-blur-sm border-amber-100">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                      <span className="text-white font-bold">{followUp.patientName.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{followUp.patientName}</h3>
                      <p className="text-sm text-gray-500">{followUp.date}</p>
                    </div>
                  </div>
                  <Badge className="bg-amber-100 text-amber-700">待回复</Badge>
                </div>
                <div className="mt-4 space-y-3">
                  <p className="text-sm font-medium text-gray-700">随访指标：</p>
                  <div className="flex flex-wrap gap-2">
                    {followUp.indicators.map((indicator) => (
                      <Badge key={indicator.name} variant="outline" className="bg-gray-50">
                        {indicator.name}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="outline" className="gap-1">
                    <Bell className="w-4 h-4" />
                    提醒
                  </Button>
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-amber-500 to-red-500 text-white gap-1"
                    onClick={() => {
                      alert('问卷已发送到患者手机');
                    }}
                  >
                    <Send className="w-4 h-4" />
                    发送问卷
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {sampleFollowUps.filter((f) => f.status === 'pending').length === 0 && (
            <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
              <CardContent className="p-8 text-center">
                <Clock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">暂无进行中的随访</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-4 space-y-4">
          {sampleFollowUps.filter((f) => f.status === 'completed').map((followUp) => (
            <Card key={followUp.id} className="bg-white/70 backdrop-blur-sm border-amber-100">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                      <span className="text-white font-bold">{followUp.patientName.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{followUp.patientName}</h3>
                      <p className="text-sm text-gray-500">{followUp.date}</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-700">已完成</Badge>
                </div>
                <div className="mt-4 space-y-3">
                  <p className="text-sm font-medium text-gray-700">指标反馈：</p>
                  <div className="space-y-2">
                    {followUp.indicators.map((indicator) => (
                      <div key={indicator.name} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-600">{indicator.name}</span>
                        <div className="flex items-center gap-2">
                          {indicator.type === 'scale' && (
                            <div className="flex items-center gap-2">
                              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-amber-500 rounded-full"
                                  style={{ width: `${(indicator.value as number / 5) * 100}%` }}
                                />
                              </div>
                              <span className="text-sm text-gray-700">{indicator.value}/5</span>
                            </div>
                          )}
                          {indicator.type === 'boolean' && (
                            <Badge className={(indicator.value as boolean) ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}>
                              {(indicator.value as boolean) ? '是' : '否'}
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="gap-1"
                    onClick={() => {
                      alert('显示王女士的症状趋势图表：\n1. 腹胀程度：从4分降到2分\n2. 入睡难易：从3分降到1分\n3. 脚凉与否：从是变为否');
                    }}
                  >
                    <TrendingUp className="w-4 h-4" />
                    查看趋势
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {sampleFollowUps.filter((f) => f.status === 'completed').length === 0 && (
            <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
              <CardContent className="p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">暂无已完成的随访</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="templates" className="mt-4">
          <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
            <CardHeader>
              <CardTitle className="text-lg">随访指标模板</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-3">
                {indicatorTemplates.map((template) => (
                  <div
                    key={template.name}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="font-medium text-gray-800">{template.name}</p>
                      <p className="text-xs text-gray-500">
                        {template.type === 'scale' ? '量表评分 (1-5)' : '是/否'}
                      </p>
                    </div>
                    <Plus className="w-4 h-4 text-amber-500" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 新建随访对话框 */}
      {showNewFollowUp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-auto">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-500" />
                新建随访计划
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 选择患者 */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">选择患者</label>
                <div className="flex flex-wrap gap-2">
                  {todayAppointments.map((apt: Appointment) => (
                    <button
                      key={apt.id}
                      className="px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-amber-50 text-sm"
                    >
                      {apt.patientName}
                    </button>
                  ))}
                </div>
              </div>

              {/* 选择指标 */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">随访指标（3-5项）</label>
                <div className="flex flex-wrap gap-2">
                  {indicatorTemplates.map((template) => (
                    <button
                      key={template.name}
                      onClick={() => toggleIndicator(template.name)}
                      className={`px-3 py-2 rounded-full text-sm transition-all ${
                        selectedIndicators.includes(template.name)
                          ? 'bg-amber-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                      }`}
                    >
                      {template.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 随访时间 */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">随访时间点</label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-sm font-bold">
                        2
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">第2天</p>
                        <p className="text-xs text-gray-500">观察初期反应</p>
                      </div>
                    </div>
                    <Switch
                      checked={schedule.day2}
                      onCheckedChange={(v) => setSchedule({ ...schedule, day2: v })}
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center text-sm font-bold">
                        5
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">第5天</p>
                        <p className="text-xs text-gray-500">观察症状趋势</p>
                      </div>
                    </div>
                    <Switch
                      checked={schedule.day5}
                      onCheckedChange={(v) => setSchedule({ ...schedule, day5: v })}
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-bold">
                        14
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">第14天</p>
                        <p className="text-xs text-gray-500">评估治疗效果</p>
                      </div>
                    </div>
                    <Switch
                      checked={schedule.day14}
                      onCheckedChange={(v) => setSchedule({ ...schedule, day14: v })}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowNewFollowUp(false)}
                >
                  取消
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-amber-500 to-red-500 text-white"
                  onClick={createFollowUp}
                >
                  创建随访
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
