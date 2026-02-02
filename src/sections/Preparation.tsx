import { useState } from 'react';
import { 
  User, 
  FileText, 
  History, 
  ClipboardList, 
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Stethoscope,
  Calendar,
  Edit3,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppStore } from '@/store';
import type { Appointment, Patient } from '@/types';

// 知识库模板
const knowledgeTemplates = [
  {
    syndromeType: '肝郁脾虚',
    inquiryPoints: ['情绪状态', '胸胁胀满', '食欲变化', '大便情况'],
    pulseHints: ['弦脉', '细脉'],
    commonFormulas: ['逍遥散', '柴胡疏肝散'],
    symptoms: ['情绪抑郁', '胸胁胀痛', '食欲不振', '腹胀便溏']
  },
  {
    syndromeType: '脾胃虚寒',
    inquiryPoints: ['畏寒肢冷', '腹痛喜按', '饮食偏好', '疲劳程度'],
    pulseHints: ['沉细', '弱脉'],
    commonFormulas: ['理中汤', '小建中汤'],
    symptoms: ['胃脘隐痛', '喜温喜按', '四肢不温', '面色苍白']
  },
  {
    syndromeType: '肾阳不足',
    inquiryPoints: ['腰膝酸软', '夜尿频多', '性功能', '畏寒程度'],
    pulseHints: ['沉细', '尺脉弱'],
    commonFormulas: ['金匮肾气丸', '右归丸'],
    symptoms: ['腰膝酸冷', '畏寒肢冷', '夜尿频多', '阳痿早泄']
  },
  {
    syndromeType: '心脾两虚',
    inquiryPoints: ['睡眠质量', '心悸健忘', '面色状况', '月经情况'],
    pulseHints: ['细弱', '沉细'],
    commonFormulas: ['归脾汤', '养心汤'],
    symptoms: ['心悸失眠', '面色萎黄', '食欲不振', '月经量少']
  }
];

// 示例历史病历
const sampleHistoryRecords = [
  {
    id: '1',
    date: '2026-01-20',
    diagnosis: '肝郁脾虚',
    prescription: '逍遥散加减',
    detailedPrescription: [
      { name: '柴胡', dosage: '9g', effect: '疏肝解郁' },
      { name: '白芍', dosage: '12g', effect: '养血柔肝' },
      { name: '当归', dosage: '9g', effect: '补血活血' },
      { name: '白术', dosage: '9g', effect: '健脾燥湿' },
      { name: '茯苓', dosage: '12g', effect: '利水渗湿' },
      { name: '甘草', dosage: '6g', effect: '调和诸药' }
    ],
    feedback: '症状明显改善，情绪平稳',
    unresolved: ['偶有腹胀']
  },
  {
    id: '2',
    date: '2026-01-06',
    diagnosis: '肝郁脾虚',
    prescription: '柴胡疏肝散',
    detailedPrescription: [
      { name: '柴胡', dosage: '9g', effect: '疏肝解郁' },
      { name: '香附', dosage: '9g', effect: '理气解郁' },
      { name: '川芎', dosage: '6g', effect: '活血行气' },
      { name: '枳壳', dosage: '9g', effect: '理气宽中' },
      { name: '白芍', dosage: '12g', effect: '养血柔肝' },
      { name: '甘草', dosage: '6g', effect: '调和诸药' }
    ],
    feedback: '胸胁胀痛减轻',
    unresolved: ['食欲仍不佳']
  }
];

export function Preparation() {
  const appointments = useAppStore((state: { appointments: Appointment[] }) => state.appointments);
  const patients = useAppStore((state: { patients: Patient[] }) => state.patients);
  
  const [selectedTemplate, setSelectedTemplate] = useState<typeof knowledgeTemplates[0] | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('templates');

  const todayAppointments = appointments.filter((a: Appointment) => a.date === '2026-01-27');
  
  const selectedPatientData = patients.find((p: Patient) => p.id === selectedPatient);
  const isNewPatient = selectedPatientData?.isNew ?? false;

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">诊前准备</h2>
        <p className="text-gray-500 mt-1">智能匹配知识库模板，生成复诊关注清单</p>
      </div>

      {/* 今日患者列表 */}
      <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-500" />
            今日待诊患者
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {todayAppointments.map((appointment: Appointment) => {
              const patient = patients.find((p: Patient) => p.id === appointment.patientId);
              const isSelected = selectedPatient === appointment.patientId;
              return (
                <button
                  key={appointment.id}
                  onClick={() => setSelectedPatient(appointment.patientId)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-500 to-red-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-amber-50'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span className="font-medium">{appointment.patientName}</span>
                  {patient?.isNew ? (
                    <Badge className="bg-green-100 text-green-700 text-xs">初诊</Badge>
                  ) : (
                    <Badge className="bg-blue-100 text-blue-700 text-xs">复诊</Badge>
                  )}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {selectedPatient ? (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* 左侧：患者信息 */}
          <div className="space-y-4">
            <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="w-5 h-5 text-amber-500" />
                  患者信息
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">
                      {selectedPatientData?.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg">{selectedPatientData?.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className={isNewPatient ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}>
                        {isNewPatient ? '初诊' : '复诊'}
                      </Badge>
                      <span className="text-sm text-gray-500">
                        {selectedPatientData?.gender === 'female' ? '女' : '男'} · {selectedPatientData?.age}岁
                      </span>
                    </div>
                  </div>
                </div>
                
                {!isNewPatient && selectedPatientData?.lastVisit && (
                  <div className="p-3 bg-amber-50 rounded-lg">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">上次就诊：</span>
                      {selectedPatientData.lastVisit}
                    </p>
                  </div>
                )}
                <div className="mt-4">
                  <Button 
                    className="w-full bg-gradient-to-r from-amber-500 to-red-500 text-white gap-2"
                    onClick={() => window.location.hash = '#/diagnosis'}
                  >
                    <Stethoscope className="w-4 h-4" />
                    进入四诊记录
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* 主诉信息 */}
            {todayAppointments.find((a: Appointment) => a.patientId === selectedPatient)?.mainComplaint && (
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ClipboardList className="w-5 h-5 text-amber-500" />
                    主诉信息
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {(() => {
                    const complaint = todayAppointments.find((a: Appointment) => a.patientId === selectedPatient)?.mainComplaint;
                    return (
                      <>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-500">部位：</span>
                          <Badge variant="outline">{complaint?.bodyPart}</Badge>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm text-gray-500">症状：</span>
                          {complaint?.symptoms.map((s: string) => (
                            <Badge key={s} className="bg-amber-100 text-amber-700">{s}</Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-500">持续时间：</span>
                          <span className="font-medium">{complaint?.duration}天</span>
                        </div>
                        <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                          {complaint?.description}
                        </p>
                      </>
                    );
                  })()}
                </CardContent>
              </Card>
            )}
          </div>

          {/* 右侧：模板或历史记录 */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white/70">
                <TabsTrigger value="templates" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
                  <Sparkles className="w-4 h-4 mr-2" />
                  知识库模板
                </TabsTrigger>
                <TabsTrigger value="history" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
                  <History className="w-4 h-4 mr-2" />
                  历史记录
                </TabsTrigger>
              </TabsList>

              <TabsContent value="templates" className="mt-4">
                {isNewPatient ? (
                  <div className="space-y-4">
                    <p className="text-sm text-gray-500">根据主诉智能匹配证型模板</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {knowledgeTemplates.map((template) => (
                        <Card
                          key={template.syndromeType}
                          className={`cursor-pointer transition-all hover:shadow-md ${
                            selectedTemplate?.syndromeType === template.syndromeType
                              ? 'border-amber-500 ring-2 ring-amber-200'
                              : 'border-amber-100'
                          }`}
                          onClick={() => setSelectedTemplate(template)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h3 className="font-bold text-gray-800">{template.syndromeType}</h3>
                              {selectedTemplate?.syndromeType === template.syndromeType && (
                                <CheckCircle2 className="w-5 h-5 text-amber-500" />
                              )}
                            </div>
                            <div className="space-y-2">
                              <div>
                                <p className="text-xs text-gray-500 mb-1">典型症状</p>
                                <div className="flex flex-wrap gap-1">
                                  {template.symptoms.map((s: string) => (
                                    <Badge key={s} className="bg-amber-50 text-amber-700 text-xs">{s}</Badge>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">问诊要点</p>
                                <div className="flex flex-wrap gap-1">
                                  {template.inquiryPoints.map((p: string) => (
                                    <span key={p} className="text-xs text-gray-600">· {p}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {selectedTemplate && (
                      <Card className="bg-amber-50/50 border-amber-200">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                            <Stethoscope className="w-4 h-4 text-amber-500" />
                            已选模板：{selectedTemplate.syndromeType}
                          </h4>
                          <div className="grid md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <p className="text-gray-500 mb-1">问诊要点</p>
                              <ul className="space-y-1">
                                {selectedTemplate.inquiryPoints.map((p: string) => (
                                  <li key={p} className="flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                                    {p}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="text-gray-500 mb-1">脉象提示</p>
                              <ul className="space-y-1">
                                {selectedTemplate.pulseHints.map((p: string) => (
                                  <li key={p} className="flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                                    {p}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="text-gray-500 mb-1">常用方剂</p>
                              <ul className="space-y-1">
                                {selectedTemplate.commonFormulas.map((f: string) => (
                                  <li key={f} className="flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                                    {f}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-4">
                            <Button variant="outline" size="sm" className="gap-1">
                              <Edit3 className="w-4 h-4" />
                              微调
                            </Button>
                            <Button variant="outline" size="sm" className="gap-1">
                              <Plus className="w-4 h-4" />
                              添加备注
                            </Button>
                            <Button 
                              size="sm" 
                              className="bg-gradient-to-r from-amber-500 to-red-500 text-white gap-1"
                              onClick={() => window.location.hash = '#/diagnosis'}
                            >
                              <Stethoscope className="w-4 h-4" />
                              四诊记录
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                ) : (
                  <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                    <CardContent className="p-8 text-center">
                      <History className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">复诊患者请查看"历史记录"标签</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="history" className="mt-4">
                {!isNewPatient ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-500">历史就诊记录与用药反馈</p>
                      <Badge className="bg-blue-100 text-blue-700">共 {sampleHistoryRecords.length} 次就诊</Badge>
                    </div>
                    
                    {/* 复诊关注清单 */}
                    <Card className="bg-amber-50/50 border-amber-200">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-amber-500" />
                          复诊关注清单
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" />
                            <div>
                              <p className="font-medium text-gray-800">用药反馈</p>
                              <p className="text-sm text-gray-600">症状明显改善，情绪平稳</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5" />
                            <div>
                              <p className="font-medium text-gray-800">脉象对比</p>
                              <p className="text-sm text-gray-600">弦脉较前缓和，细脉仍存</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-red-500 mt-0.5" />
                            <div>
                              <p className="font-medium text-gray-800">未解决问题</p>
                              <p className="text-sm text-gray-600">偶有腹胀，需进一步调理</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* 历史记录时间轴 */}
                    <div className="space-y-4">
                      {sampleHistoryRecords.map((record, index) => (
                        <Card key={record.id} className="bg-white/70 backdrop-blur-sm border-amber-100">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-4">
                              <div className="flex flex-col items-center">
                                <div className="w-3 h-3 rounded-full bg-amber-500" />
                                {index < sampleHistoryRecords.length - 1 && (
                                  <div className="w-0.5 h-full bg-amber-200 mt-1" />
                                )}
                              </div>
                              <div className="flex-1 pb-4">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="font-semibold text-gray-800">{record.date}</span>
                                  <Badge className="bg-amber-100 text-amber-700">{record.diagnosis}</Badge>
                                </div>
                                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-500">处方：</span>{record.prescription}</p>
                  {record.detailedPrescription && (
                    <div className="mt-2">
                      <p className="text-gray-500">详细处方：</p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 mt-1">
                        {record.detailedPrescription.map((item, idx) => (
                          <div key={idx} className="bg-gray-50 p-1.5 rounded text-xs">
                            <span className="font-medium">{item.name}</span>
                            <span className="text-amber-600 ml-1">{item.dosage}</span>
                            <p className="text-gray-500">{item.effect}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <p><span className="text-gray-500">反馈：</span>{record.feedback}</p>
                  {record.unresolved.length > 0 && (
                    <p className="text-amber-600">
                      <span className="text-gray-500">待解决：</span>
                      {record.unresolved.join('、')}
                    </p>
                  )}
                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                    <CardContent className="p-8 text-center">
                      <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">初诊患者暂无历史记录</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      ) : (
        <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
          <CardContent className="p-12 text-center">
            <User className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">请选择上方患者开始诊前准备</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
