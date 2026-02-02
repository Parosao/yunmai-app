import { useState } from 'react';
import { 
  MessageSquare, 
  Eye, 
  Activity, 
  MapPin,
  Sparkles,
  Save,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { useAppStore } from '@/store';
import type { FourDiagnosis } from '@/types';

// 症状标签
const symptomTags = {
  inquiry: [
    '纳差', '多梦', '失眠', '乏力', '头晕', '头痛', '胸闷', '心悸',
    '腹胀', '便秘', '腹泻', '口干', '口苦', '畏寒', '发热', '汗出',
    '腰酸', '膝软', '耳鸣', '目眩', '情绪抑郁', '易怒', '健忘'
  ],
  tongueColor: ['淡红', '淡白', '红', '绛', '紫'],
  tongueCoating: ['白', '黄', '灰', '黑', '腻', '薄', '厚', '剥'],
  tongueFeatures: ['齿痕', '裂纹', '红点', '瘀斑']
};

// 脉象选项
const pulseLevels = [
  { value: -3, label: '-3', desc: '极弱' },
  { value: -2, label: '-2', desc: '弱' },
  { value: -1, label: '-1', desc: '偏弱' },
  { value: 0, label: '0', desc: '平' },
  { value: 1, label: '+1', desc: '偏强' },
  { value: 2, label: '+2', desc: '强' },
  { value: 3, label: '+3', desc: '极强' }
];

// 经络穴位
const meridianPoints = [
  // 头部
  { name: '百会', x: 50, y: 15 },
  { name: '太阳', x: 35, y: 25 },
  { name: '风池', x: 40, y: 30 },
  { name: '印堂', x: 50, y: 20 },
  { name: '攒竹', x: 45, y: 20 },
  { name: '鱼腰', x: 50, y: 20 },
  { name: '丝竹空', x: 55, y: 20 },
  
  // 颈部
  { name: '风府', x: 50, y: 28 },
  { name: '天柱', x: 45, y: 32 },
  
  // 胸部
  { name: '膻中', x: 50, y: 40 },
  { name: '中脘', x: 50, y: 48 },
  
  // 背部
  { name: '大椎', x: 50, y: 35 },
  { name: '肺俞', x: 40, y: 42 },
  { name: '心俞', x: 40, y: 45 },
  { name: '肝俞', x: 45, y: 48 },
  { name: '脾俞', x: 45, y: 52 },
  { name: '胃俞', x: 55, y: 52 },
  { name: '肾俞', x: 45, y: 58 },
  { name: '命门', x: 50, y: 55 },
  { name: '腰阳关', x: 50, y: 62 },
  
  // 上肢
  { name: '肩髃', x: 30, y: 38 },
  { name: '曲池', x: 25, y: 45 },
  { name: '合谷', x: 15, y: 55 },
  { name: '内关', x: 30, y: 50 },
  { name: '外关', x: 25, y: 50 },
  
  // 下肢
  { name: '环跳', x: 35, y: 70 },
  { name: '风市', x: 40, y: 70 },
  { name: '阳陵泉', x: 38, y: 75 },
  { name: '阴陵泉', x: 42, y: 75 },
  { name: '足三里', x: 40, y: 80 },
  { name: '上巨虚', x: 40, y: 83 },
  { name: '下巨虚', x: 40, y: 86 },
  { name: '三阴交', x: 45, y: 85 },
  { name: '太冲', x: 55, y: 90 },
  { name: '太溪', x: 60, y: 92 },
  { name: '涌泉', x: 50, y: 95 }
];

export function Diagnosis() {
  const currentPatient = useAppStore((state) => state.currentPatient);
  const setCurrentDiagnosis = useAppStore((state) => state.setCurrentDiagnosis);
  const setCurrentSyndrome = useAppStore((state) => state.setCurrentSyndrome);
  
  const [activeTab, setActiveTab] = useState('inquiry');
  
  // 问诊状态
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [mainComplaint, setMainComplaint] = useState('');
  const [pastHistory, setPastHistory] = useState('');
  const [sleep, setSleep] = useState('');
  const [appetite, setAppetite] = useState('');
  const [stool, setStool] = useState('');
  const [urine, setUrine] = useState('');
  const [thirst, setThirst] = useState('');
  const [energy, setEnergy] = useState('');
  const [menstruation, setMenstruation] = useState('');
  const [sexFunction, setSexFunction] = useState('');
  
  // 舌诊状态
  const [tongueColor, setTongueColor] = useState('');
  const [tongueCoating, setTongueCoating] = useState('');
  const [tongueShape, setTongueShape] = useState<string[]>([]);
  const [tongueTexture, setTongueTexture] = useState('');
  const [tongueThickness, setTongueThickness] = useState('');
  const [moisture, setMoisture] = useState('');
  const [sublingualVeins, setSublingualVeins] = useState('');
  const [toothMarks, setToothMarks] = useState(false);
  const [cracks, setCracks] = useState(false);
  
  // 四部脉状态
  const [fourPulse, setFourPulse] = useState({
    renying: { left: 0, right: 0 },
    taiyuan: { left: 0, right: 0 },
    chongyang: { left: 0, right: 0 },
    taixi: { left: 0, right: 0 }
  });
  
  // 寸口脉状态
  const [cunkouPulse, setCunkouPulse] = useState({
    left: { 
      cun: { float: 0, deep: 0, name: '小肠' }, 
      guan: { float: 0, deep: 0, name: '胆' }, 
      chi: { float: 0, deep: 0, name: '膀胱' }
    },
    right: { 
      cun: { float: 0, deep: 0, name: '大肠' }, 
      guan: { float: 0, deep: 0, name: '胃' }, 
      chi: { float: 0, deep: 0, name: '三焦' }
    }
  });
  
  // 寸口脉沉取脏腑
  const cunkouOrgans = {
    left: {
      cun: '心',
      guan: '肝',
      chi: '肾阴'
    },
    right: {
      cun: '肺',
      guan: '脾',
      chi: '肾阳'
    }
  };
  
  // 经络巡推状态
  const [selectedPoints, setSelectedPoints] = useState<{name: string, level: number}[]>([]);
  
  // 辨证草稿
  const [syndrome, setSyndrome] = useState({
    overallState: '',
    corePathogenesis: '',
    prescriptionDirection: ''
  });
  
  // 八纲辨证状态
  const [eightPrinciple, setEightPrinciple] = useState({
    overall: '',
    upper: '',
    lower: '',
    middleJiao: '',
    renyingVsChongyang: '',
    stomachQi: '',
    root: '',
    spirit: ''
  });

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  const updateFourPulse = (position: string, side: 'left' | 'right', value: number) => {
    setFourPulse((prev) => ({
      ...prev,
      [position]: { ...prev[position as keyof typeof prev], [side]: value }
    }));
  };

  const updateCunkouPulse = (side: 'left' | 'right', position: string, type: 'float' | 'deep', value: number) => {
    setCunkouPulse((prev) => ({
      ...prev,
      [side]: {
        ...prev[side],
        [position]: { ...prev[side][position as keyof typeof prev[typeof side]], [type]: value }
      }
    }));
  };

  const togglePoint = (pointName: string) => {
    setSelectedPoints((prev) => {
      const existing = prev.find((p) => p.name === pointName);
      if (existing) {
        if (existing.level >= 3) {
          return prev.filter((p) => p.name !== pointName);
        }
        return prev.map((p) =>
          p.name === pointName ? { ...p, level: p.level + 1 } : p
        );
      }
      return [...prev, { name: pointName, level: 1 }];
    });
  };

  const getPointLevel = (pointName: string) => {
    const point = selectedPoints.find((p) => p.name === pointName);
    return point?.level || 0;
  };

  // 自动生成辨证
  const generateSyndrome = () => {
    // 根据四诊信息自动推断
    let overallState = '气血调和';
    let corePathogenesis = '无明显病机';
    let prescriptionDirection = '无需用药，调养即可';
    
    // 根据症状推断
    if (selectedSymptoms.includes('情绪抑郁') && selectedSymptoms.includes('腹胀')) {
      overallState = '肝郁脾虚';
      corePathogenesis = '肝气郁结，横逆犯脾';
      prescriptionDirection = '疏肝健脾，理气和中';
    } else if (selectedSymptoms.includes('畏寒') && selectedSymptoms.includes('腰酸')) {
      overallState = '肾阳不足';
      corePathogenesis = '命门火衰，温煦失职';
      prescriptionDirection = '温补肾阳，益精填髓';
    } else if (selectedSymptoms.includes('失眠') && selectedSymptoms.includes('多梦')) {
      overallState = '心脾两虚';
      corePathogenesis = '心血不足，脾虚失养';
      prescriptionDirection = '补益心脾，养血安神';
    }
    
    setSyndrome({ overallState, corePathogenesis, prescriptionDirection });
    setCurrentSyndrome({ overallState, corePathogenesis, prescriptionDirection });
  };

  const saveDiagnosis = () => {
    const diagnosis = {
      inquiry: {
        symptoms: selectedSymptoms,
        sleep,
        appetite,
        stool,
        urine
      },
      tongue: {
        color: tongueColor,
        coating: tongueCoating,
        thickness: tongueThickness,
        toothMarks,
        cracks
      },
      fourPulse,
      cunkouPulse,
      meridian: { points: selectedPoints.map((p) => ({ name: p.name, x: 0, y: 0, level: p.level as 1 | 2 | 3 })) }
    };
    setCurrentDiagnosis(diagnosis as FourDiagnosis);
  };

  if (!currentPatient) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">四诊记录</h2>
          <p className="text-gray-500 mt-1">结构化录入四诊信息，智能辨证辅助</p>
        </div>
        <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
          <CardContent className="p-12 text-center">
            <User className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">请先选择患者开始四诊记录</p>
            <p className="text-sm text-gray-400 mt-2">可在"预约挂号"或"诊前准备"中选择患者</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">四诊记录</h2>
          <p className="text-gray-500 mt-1">患者：{currentPatient.name} · {currentPatient.gender === 'female' ? '女' : '男'} · {currentPatient.age}岁</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={generateSyndrome} className="gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            智能辨证
          </Button>
          <Button onClick={saveDiagnosis} className="bg-gradient-to-r from-amber-500 to-red-500 text-white gap-2">
            <Save className="w-4 h-4" />
            保存记录
          </Button>
        </div>
      </div>

      <div className="grid xl:grid-cols-3 gap-6">
        {/* 左侧：四诊录入 */}
        <div className="xl:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-white/70">
              <TabsTrigger value="inquiry" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white gap-1">
                <MessageSquare className="w-4 h-4" />
                问诊
              </TabsTrigger>
              <TabsTrigger value="tongue" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white gap-1">
                <Eye className="w-4 h-4" />
                舌诊
              </TabsTrigger>
              <TabsTrigger value="pulse" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white gap-1">
                <Activity className="w-4 h-4" />
                脉诊
              </TabsTrigger>
              <TabsTrigger value="meridian" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white gap-1">
                <MapPin className="w-4 h-4" />
                经络
              </TabsTrigger>
            </TabsList>

            {/* 问诊 */}
            <TabsContent value="inquiry" className="mt-4">
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-lg">问诊记录</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* 主诉 */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">主诉</label>
                    <Textarea
                      value={mainComplaint}
                      onChange={(e) => setMainComplaint(e.target.value)}
                      placeholder="请描述患者的主要症状..."
                      className="bg-white/70"
                      rows={2}
                    />
                  </div>

                  {/* 既往病史 */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">既往病史</label>
                    <Textarea
                      value={pastHistory}
                      onChange={(e) => setPastHistory(e.target.value)}
                      placeholder="请描述患者的既往病史..."
                      className="bg-white/70"
                      rows={2}
                    />
                  </div>

                  {/* 症状标签 */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">症状标签</label>
                    <div className="flex flex-wrap gap-2">
                      {symptomTags.inquiry.map((symptom) => (
                        <button
                          key={symptom}
                          onClick={() => toggleSymptom(symptom)}
                          className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                            selectedSymptoms.includes(symptom)
                              ? 'bg-amber-500 text-white shadow-md'
                              : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                          }`}
                        >
                          {symptom}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 基础生理功能 */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">睡眠</label>
                      <div className="flex flex-wrap gap-2">
                        {['良好', '一般', '入睡难', '易醒', '多梦'].map((item) => (
                          <button
                            key={item}
                            onClick={() => setSleep(item)}
                            className={`px-3 py-1 rounded-lg text-sm transition-all ${
                              sleep === item
                                ? 'bg-amber-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">食欲</label>
                      <div className="flex flex-wrap gap-2">
                        {['正常', '纳差', '多食', '喜热', '喜冷'].map((item) => (
                          <button
                            key={item}
                            onClick={() => setAppetite(item)}
                            className={`px-3 py-1 rounded-lg text-sm transition-all ${
                              appetite === item
                                ? 'bg-amber-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">大便</label>
                      <div className="flex flex-wrap gap-2">
                        {['正常', '便秘', '溏薄', '干结', '不爽'].map((item) => (
                          <button
                            key={item}
                            onClick={() => setStool(item)}
                            className={`px-3 py-1 rounded-lg text-sm transition-all ${
                              stool === item
                                ? 'bg-amber-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">小便</label>
                      <div className="flex flex-wrap gap-2">
                        {['正常', '频数', '短赤', '清长', '夜尿多'].map((item) => (
                          <button
                            key={item}
                            onClick={() => setUrine(item)}
                            className={`px-3 py-1 rounded-lg text-sm transition-all ${
                              urine === item
                                ? 'bg-amber-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">口渴</label>
                      <div className="flex flex-wrap gap-2">
                        {['正常', '口干', '口苦', '口渴多饮', '口渴不欲饮'].map((item) => (
                          <button
                            key={item}
                            onClick={() => setThirst(item)}
                            className={`px-3 py-1 rounded-lg text-sm transition-all ${
                              thirst === item
                                ? 'bg-amber-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">精力</label>
                      <div className="flex flex-wrap gap-2">
                        {['良好', '一般', '乏力', '疲劳', '神疲'].map((item) => (
                          <button
                            key={item}
                            onClick={() => setEnergy(item)}
                            className={`px-3 py-1 rounded-lg text-sm transition-all ${
                              energy === item
                                ? 'bg-amber-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 性别相关 */}
                  {currentPatient?.gender === 'female' && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">生理期</label>
                      <div className="flex flex-wrap gap-2">
                        {['正常', '提前', '延后', '量多', '量少', '痛经'].map((item) => (
                          <button
                            key={item}
                            onClick={() => setMenstruation(item)}
                            className={`px-3 py-1 rounded-lg text-sm transition-all ${
                              menstruation === item
                                ? 'bg-amber-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentPatient?.gender === 'male' && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">性功能</label>
                      <div className="flex flex-wrap gap-2">
                        {['正常', '勃起不坚', '早泄', '遗精', '性欲减退'].map((item) => (
                          <button
                            key={item}
                            onClick={() => setSexFunction(item)}
                            className={`px-3 py-1 rounded-lg text-sm transition-all ${
                              sexFunction === item
                                ? 'bg-amber-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* 舌诊 */}
            <TabsContent value="tongue" className="mt-4">
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-lg">舌象观察</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* 舌色 */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-600">舌色</label>
                    <div className="flex flex-wrap gap-2">
                      {symptomTags.tongueColor.map((color) => (
                        <button
                          key={color}
                          onClick={() => setTongueColor(color)}
                          className={`px-4 py-2 rounded-lg text-sm transition-all ${
                            tongueColor === color
                              ? 'bg-amber-500 text-white shadow-md'
                              : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 舌形 */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-600">舌形</label>
                    <div className="flex flex-wrap gap-2">
                      {['胖大', '瘦小', '齿痕', '裂纹', '芒刺', '歪斜'].map((shape) => (
                        <button
                          key={shape}
                          onClick={() => {
                            if (tongueShape.includes(shape)) {
                              setTongueShape(tongueShape.filter(s => s !== shape));
                            } else {
                              setTongueShape([...tongueShape, shape]);
                            }
                          }}
                          className={`px-4 py-2 rounded-lg text-sm transition-all ${
                            tongueShape.includes(shape)
                              ? 'bg-amber-500 text-white shadow-md'
                              : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                          }`}
                        >
                          {shape}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 舌质 */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-600">舌质</label>
                    <div className="flex flex-wrap gap-2">
                      {['娇嫩', '苍老', '柔软', '强硬', '震颤'].map((texture) => (
                        <button
                          key={texture}
                          onClick={() => setTongueTexture(texture)}
                          className={`px-4 py-2 rounded-lg text-sm transition-all ${
                            tongueTexture === texture
                              ? 'bg-amber-500 text-white shadow-md'
                              : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                          }`}
                        >
                          {texture}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 舌苔 */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-600">舌苔</label>
                    <div className="flex flex-wrap gap-2">
                      {symptomTags.tongueCoating.map((coating) => (
                        <button
                          key={coating}
                          onClick={() => setTongueCoating(coating)}
                          className={`px-4 py-2 rounded-lg text-sm transition-all ${
                            tongueCoating === coating
                              ? 'bg-amber-500 text-white shadow-md'
                              : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                          }`}
                        >
                          {coating}
                        </button>
                      ))}
                    </div>
                  </div>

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
                  </div>

                  {/* 润度 */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-600">润度</label>
                    <div className="flex flex-wrap gap-2">
                      {['润', '燥', '滑', '干'].map((moist) => (
                        <button
                          key={moist}
                          onClick={() => setMoisture(moist)}
                          className={`px-4 py-2 rounded-lg text-sm transition-all ${
                            moisture === moist
                              ? 'bg-amber-500 text-white shadow-md'
                              : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                          }`}
                        >
                          {moist}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 舌底瘀络 */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-600">舌底瘀络</label>
                    <div className="flex flex-wrap gap-2">
                      {['正常', '轻度', '中度', '重度'].map((vein) => (
                        <button
                          key={vein}
                          onClick={() => setSublingualVeins(vein)}
                          className={`px-4 py-2 rounded-lg text-sm transition-all ${
                            sublingualVeins === vein
                              ? 'bg-amber-500 text-white shadow-md'
                              : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                          }`}
                        >
                          {vein}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 其他特征 */}
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={toothMarks}
                        onChange={(e) => setToothMarks(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                      />
                      <span className="text-sm text-gray-600">齿痕</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cracks}
                        onChange={(e) => setCracks(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                      />
                      <span className="text-sm text-gray-600">裂纹</span>
                    </label>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 脉诊 */}
            <TabsContent value="pulse" className="mt-4 space-y-4">
              {/* 四部脉 */}
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-lg">四部脉</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {[
                      { key: 'renying', label: '人迎', desc: '颈部' },
                      { key: 'taiyuan', label: '太渊', desc: '腕部' },
                      { key: 'chongyang', label: '冲阳', desc: '足背' },
                      { key: 'taixi', label: '太溪', desc: '踝后' }
                    ].map((pulse) => (
                      <div key={pulse.key} className="space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-800">{pulse.label}</span>
                          <span className="text-xs text-gray-500">({pulse.desc})</span>
                        </div>
                        <div className="flex gap-4">
                          <div className="flex-1 space-y-2">
                            <span className="text-xs text-gray-500">左侧</span>
                            <div className="flex gap-1">
                              {pulseLevels.map((level) => (
                                <button
                                  key={level.value}
                                  onClick={() => updateFourPulse(pulse.key, 'left', level.value)}
                                  className={`flex-1 py-2 text-xs rounded transition-all ${
                                    fourPulse[pulse.key as keyof typeof fourPulse].left === level.value
                                      ? 'bg-amber-500 text-white'
                                      : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                                  }`}
                                >
                                  {level.label}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="flex-1 space-y-2">
                            <span className="text-xs text-gray-500">右侧</span>
                            <div className="flex gap-1">
                              {pulseLevels.map((level) => (
                                <button
                                  key={level.value}
                                  onClick={() => updateFourPulse(pulse.key, 'right', level.value)}
                                  className={`flex-1 py-2 text-xs rounded transition-all ${
                                    fourPulse[pulse.key as keyof typeof fourPulse].right === level.value
                                      ? 'bg-amber-500 text-white'
                                      : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                                  }`}
                                >
                                  {level.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 寸口脉 */}
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-lg">寸口脉</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {['left', 'right'].map((side) => (
                      <div key={side} className="space-y-4">
                        <h4 className="font-medium text-gray-800">{side === 'left' ? '左手' : '右手'}</h4>
                        {['cun', 'guan', 'chi'].map((position) => (
                          <div key={position} className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-600">
                                {position === 'cun' ? '寸' : position === 'guan' ? '关' : '尺'}
                              </span>
                              <span className="text-xs text-amber-600">
                                浮取: {cunkouPulse[side as 'left' | 'right'][position as 'cun' | 'guan' | 'chi'].name}
                              </span>
                              <span className="text-xs text-green-600">
                                沉取: {cunkouOrgans[side as 'left' | 'right'][position as 'cun' | 'guan' | 'chi']}
                              </span>
                            </div>
                            <div className="flex gap-2">
                              <div className="flex-1">
                                <span className="text-xs text-gray-500">浮取</span>
                                <div className="flex gap-0.5 mt-1">
                                  {pulseLevels.map((level) => (
                                    <button
                                      key={level.value}
                                      onClick={() => updateCunkouPulse(side as 'left' | 'right', position, 'float', level.value)}
                                      className={`flex-1 py-1.5 text-xs rounded transition-all ${
                                        cunkouPulse[side as 'left' | 'right'][position as 'cun' | 'guan' | 'chi'].float === level.value
                                          ? 'bg-amber-500 text-white'
                                          : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                                      }`}
                                    >
                                      {level.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <div className="flex-1">
                                <span className="text-xs text-gray-500">沉取</span>
                                <div className="flex gap-0.5 mt-1">
                                  {pulseLevels.map((level) => (
                                    <button
                                      key={level.value}
                                      onClick={() => updateCunkouPulse(side as 'left' | 'right', position, 'deep', level.value)}
                                      className={`flex-1 py-1.5 text-xs rounded transition-all ${
                                        cunkouPulse[side as 'left' | 'right'][position as 'cun' | 'guan' | 'chi'].deep === level.value
                                          ? 'bg-amber-500 text-white'
                                          : 'bg-gray-100 text-gray-600 hover:bg-amber-50'
                                      }`}
                                    >
                                      {level.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 经络巡推 */}
            <TabsContent value="meridian" className="mt-4">
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-lg">经络巡推 - 压痛点标记</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative bg-gradient-to-b from-amber-50 to-orange-50 rounded-xl p-8 min-h-[500px]">
                    {/* 人体轮廓示意 */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-48 h-[400px]">
                        {/* 简化的经络图 */}
                        <svg viewBox="0 0 100 200" className="w-full h-full">
                          {/* 头部 */}
                          <ellipse cx="50" cy="20" rx="15" ry="18" fill="none" stroke="#d4a574" strokeWidth="1" />
                          {/* 躯干 */}
                          <path d="M35 38 L30 100 L35 160 L50 170 L65 160 L70 100 L65 38" fill="none" stroke="#d4a574" strokeWidth="1" />
                          {/* 手臂 */}
                          <path d="M30 50 L15 80 L20 100" fill="none" stroke="#d4a574" strokeWidth="1" />
                          <path d="M70 50 L85 80 L80 100" fill="none" stroke="#d4a574" strokeWidth="1" />
                          {/* 腿部 */}
                          <path d="M35 160 L30 190 L40 195" fill="none" stroke="#d4a574" strokeWidth="1" />
                          <path d="M65 160 L70 190 L60 195" fill="none" stroke="#d4a574" strokeWidth="1" />
                        </svg>
                        
                        {/* 穴位标记 */}
                        {meridianPoints.map((point) => {
                          const level = getPointLevel(point.name);
                          return (
                            <button
                              key={point.name}
                              onClick={() => togglePoint(point.name)}
                              className="absolute transform -translate-x-1/2 -translate-y-1/2"
                              style={{ left: `${point.x}%`, top: `${point.y}%` }}
                            >
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                                level === 0
                                  ? 'bg-white/80 text-gray-400 border border-gray-300'
                                  : level === 1
                                  ? 'bg-yellow-400 text-white'
                                  : level === 2
                                  ? 'bg-orange-500 text-white'
                                  : 'bg-red-600 text-white ring-2 ring-red-300'
                              }`}>
                                {level || '+'}
                              </div>
                              <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs text-gray-600 whitespace-nowrap">
                                {point.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    
                    {/* 图例 */}
                    <div className="absolute bottom-4 left-4 bg-white/90 rounded-lg p-3 shadow-sm">
                      <p className="text-xs font-medium text-gray-600 mb-2">压痛程度</p>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full bg-yellow-400" />
                          <span className="text-xs text-gray-500">轻度 (+)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full bg-orange-500" />
                          <span className="text-xs text-gray-500">中度 (++)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full bg-red-600" />
                          <span className="text-xs text-gray-500">重度 (+++)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* 右侧：辨证草稿 */}
        <div className="space-y-4">
          {/* 八纲辨证 */}
          <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-500" />
                八纲辨证
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                {/* 整体 */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">整体</label>
                  <select
                    value={eightPrinciple.overall}
                    onChange={(e) => setEightPrinciple({ ...eightPrinciple, overall: e.target.value })}
                    className="w-full p-2 rounded-lg border border-gray-300 bg-white/70"
                  >
                    <option value="">请选择</option>
                    <option value="阳虚">阳虚</option>
                    <option value="阴虚">阴虚</option>
                    <option value="阳实">阳实</option>
                    <option value="阴实">阴实</option>
                    <option value="阴阳两虚">阴阳两虚</option>
                    <option value="上部为甚">上部为甚</option>
                    <option value="下部为甚">下部为甚</option>
                  </select>
                </div>
                {/* 上部 */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">上部</label>
                  <select
                    value={eightPrinciple.upper}
                    onChange={(e) => setEightPrinciple({ ...eightPrinciple, upper: e.target.value })}
                    className="w-full p-2 rounded-lg border border-gray-300 bg-white/70"
                  >
                    <option value="">请选择</option>
                    <option value="阳虚">阳虚</option>
                    <option value="阴虚">阴虚</option>
                    <option value="阳实">阳实</option>
                    <option value="阴实">阴实</option>
                    <option value="阴阳两虚">阴阳两虚</option>
                    <option value="上部为甚">上部为甚</option>
                    <option value="下部为甚">下部为甚</option>
                  </select>
                </div>
                {/* 下部 */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">下部</label>
                  <select
                    value={eightPrinciple.lower}
                    onChange={(e) => setEightPrinciple({ ...eightPrinciple, lower: e.target.value })}
                    className="w-full p-2 rounded-lg border border-gray-300 bg-white/70"
                  >
                    <option value="">请选择</option>
                    <option value="阳虚">阳虚</option>
                    <option value="阴虚">阴虚</option>
                    <option value="阳实">阳实</option>
                    <option value="阴实">阴实</option>
                    <option value="阴阳两虚">阴阳两虚</option>
                    <option value="上部为甚">上部为甚</option>
                    <option value="下部为甚">下部为甚</option>
                  </select>
                </div>
                {/* 中焦 */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">中焦</label>
                  <select
                    value={eightPrinciple.middleJiao}
                    onChange={(e) => setEightPrinciple({ ...eightPrinciple, middleJiao: e.target.value })}
                    className="w-full p-2 rounded-lg border border-gray-300 bg-white/70"
                  >
                    <option value="">请选择</option>
                    <option value="尚可">尚可</option>
                    <option value="有堵">有堵</option>
                  </select>
                </div>
                {/* 人迎对比冲阳 */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">人迎对比冲阳</label>
                  <select
                    value={eightPrinciple.renyingVsChongyang}
                    onChange={(e) => setEightPrinciple({ ...eightPrinciple, renyingVsChongyang: e.target.value })}
                    className="w-full p-2 rounded-lg border border-gray-300 bg-white/70"
                  >
                    <option value="">请选择</option>
                    <option value="大于">大于</option>
                    <option value="等于">等于</option>
                    <option value="小于">小于</option>
                  </select>
                </div>
                {/* 胃气 */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">胃气</label>
                  <select
                    value={eightPrinciple.stomachQi}
                    onChange={(e) => setEightPrinciple({ ...eightPrinciple, stomachQi: e.target.value })}
                    className="w-full p-2 rounded-lg border border-gray-300 bg-white/70"
                  >
                    <option value="">请选择</option>
                    <option value="柔和">柔和</option>
                    <option value="过旺">过旺</option>
                    <option value="偏弱">偏弱</option>
                    <option value="不柔和">不柔和</option>
                    <option value="竭尽">竭尽</option>
                  </select>
                </div>
                {/* 根 */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">根</label>
                  <select
                    value={eightPrinciple.root}
                    onChange={(e) => setEightPrinciple({ ...eightPrinciple, root: e.target.value })}
                    className="w-full p-2 rounded-lg border border-gray-300 bg-white/70"
                  >
                    <option value="">请选择</option>
                    <option value="有">有</option>
                    <option value="弱">弱</option>
                    <option value="无">无</option>
                  </select>
                </div>
                {/* 神 */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">神</label>
                  <select
                    value={eightPrinciple.spirit}
                    onChange={(e) => setEightPrinciple({ ...eightPrinciple, spirit: e.target.value })}
                    className="w-full p-2 rounded-lg border border-gray-300 bg-white/70"
                  >
                    <option value="">请选择</option>
                    <option value="有">有</option>
                    <option value="弱">弱</option>
                    <option value="乱">乱</option>
                    <option value="结">结</option>
                    <option value="代">代</option>
                    <option value="迟">迟</option>
                    <option value="数">数</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* 实时辨证草稿 */}
          <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                实时辨证草稿
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">整体状态</label>
                <Textarea
                  value={syndrome.overallState}
                  onChange={(e) => setSyndrome({ ...syndrome, overallState: e.target.value })}
                  placeholder="如：上热下寒，肾阳不足"
                  className="bg-white/70"
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">核心病机</label>
                <Textarea
                  value={syndrome.corePathogenesis}
                  onChange={(e) => setSyndrome({ ...syndrome, corePathogenesis: e.target.value })}
                  placeholder="如：肝郁乘脾"
                  className="bg-white/70"
                  rows={2}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">底方方向</label>
                <Textarea
                  value={syndrome.prescriptionDirection}
                  onChange={(e) => setSyndrome({ ...syndrome, prescriptionDirection: e.target.value })}
                  placeholder="如：疏肝健脾 + 温肾"
                  className="bg-white/70"
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          {/* 已选症状汇总 */}
          <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
            <CardHeader>
              <CardTitle className="text-base">四诊信息汇总</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">问诊症状</p>
                <div className="flex flex-wrap gap-1">
                  {selectedSymptoms.length > 0 ? (
                    selectedSymptoms.map((s) => (
                      <Badge key={s} className="bg-amber-100 text-amber-700 text-xs">{s}</Badge>
                    ))
                  ) : (
                    <span className="text-xs text-gray-400">未选择</span>
                  )}
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">舌象</p>
                <p className="text-sm text-gray-700">
                  {tongueColor || tongueCoating ? `${tongueColor}舌 ${tongueCoating}苔` : '未记录'}
                  {toothMarks && ' 有齿痕'}
                  {cracks && ' 有裂纹'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">压痛穴位</p>
                <div className="flex flex-wrap gap-1">
                  {selectedPoints.length > 0 ? (
                    selectedPoints.map((p) => (
                      <Badge key={p.name} className="bg-red-100 text-red-700 text-xs">
                        {p.name} {'+'.repeat(p.level)}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-gray-400">未标记</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
