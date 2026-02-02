import { useState } from 'react';
import { 
  Pill, 
  Activity, 
  Minus, 
  Send,
  FileText,
  Sparkles,
  Save,
  User,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAppStore } from '@/store';
import type { Patient, SyndromeDifferentiation, Prescription as PrescriptionType, PrescriptionItem } from '@/types';

// 中药数据库
const herbalMedicines = [
  { name: '柴胡', effect: '疏肝解郁', target: '肝经', pulse: '人迎' },
  { name: '白芍', effect: '养血柔肝', target: '肝经', pulse: '人迎' },
  { name: '当归', effect: '补血活血', target: '心肝', pulse: '太渊' },
  { name: '黄芪', effect: '补气升阳', target: '脾肺', pulse: '太渊' },
  { name: '党参', effect: '补中益气', target: '脾肺', pulse: '太渊' },
  { name: '白术', effect: '健脾燥湿', target: '脾胃', pulse: '冲阳' },
  { name: '茯苓', effect: '利水渗湿', target: '心脾', pulse: '太溪' },
  { name: '甘草', effect: '调和诸药', target: '脾胃', pulse: '冲阳' },
  { name: '肉桂', effect: '温肾助阳', target: '肾', pulse: '太溪' },
  { name: '附子', effect: '回阳救逆', target: '肾心', pulse: '太溪' },
  { name: '熟地黄', effect: '滋阴补血', target: '肝肾', pulse: '太溪' },
  { name: '山茱萸', effect: '补益肝肾', target: '肝肾', pulse: '太溪' },
  { name: '枸杞子', effect: '滋补肝肾', target: '肝肾', pulse: '太溪' },
  { name: '丹参', effect: '活血祛瘀', target: '心肝', pulse: '太渊' },
  { name: '川芎', effect: '活血行气', target: '肝胆', pulse: '人迎' },
  { name: '香附', effect: '理气解郁', target: '肝', pulse: '人迎' },
  { name: '陈皮', effect: '理气健脾', target: '脾胃', pulse: '冲阳' },
  { name: '半夏', effect: '燥湿化痰', target: '脾胃', pulse: '冲阳' }
];

// 针灸穴位
const acupuncturePoints = [
  { name: '内关', effect: '宁心安神', target: '心包经', pulse: '人迎' },
  { name: '足三里', effect: '健脾和胃', target: '胃经', pulse: '冲阳' },
  { name: '太冲', effect: '疏肝理气', target: '肝经', pulse: '人迎' },
  { name: '三阴交', effect: '调理肝脾肾', target: '脾经', pulse: '太溪' },
  { name: '合谷', effect: '清热解表', target: '大肠经', pulse: '人迎' },
  { name: '曲池', effect: '清热利湿', target: '大肠经', pulse: '人迎' },
  { name: '关元', effect: '培元固本', target: '任脉', pulse: '太溪' },
  { name: '气海', effect: '益气助阳', target: '任脉', pulse: '太渊' },
  { name: '百会', effect: '升阳举陷', target: '督脉', pulse: '人迎' },
  { name: '神门', effect: '宁心安神', target: '心经', pulse: '太渊' },
  { name: '肾俞', effect: '补肾益精', target: '膀胱经', pulse: '太溪' },
  { name: '脾俞', effect: '健脾益气', target: '膀胱经', pulse: '冲阳' }
];

export function Prescription() {
  const currentPatient = useAppStore((state: { currentPatient: Patient | null }) => state.currentPatient);
  const currentSyndrome = useAppStore((state: { currentSyndrome: SyndromeDifferentiation | null }) => state.currentSyndrome);
  const setCurrentPrescription = useAppStore((state: { setCurrentPrescription: (p: PrescriptionType | null) => void }) => state.setCurrentPrescription);
  
  const [activeTab, setActiveTab] = useState('herbal');
  const [showPatientCard, setShowPatientCard] = useState(false);
  
  // 中药处方
  const [herbalPrescription, setHerbalPrescription] = useState({
    overall: [] as PrescriptionItem[],
    local: [] as PrescriptionItem[],
    functional: [] as PrescriptionItem[]
  });
  
  // 针灸处方
  const [acupuncturePrescription, setAcupuncturePrescription] = useState({
    overall: [] as PrescriptionItem[],
    local: [] as PrescriptionItem[],
    functional: [] as PrescriptionItem[]
  });

  const addHerbalMedicine = (category: 'overall' | 'local' | 'functional', medicine: typeof herbalMedicines[0]) => {
    setHerbalPrescription((prev) => ({
      ...prev,
      [category]: [...prev[category], { 
        name: medicine.name, 
        effect: medicine.effect,
        targetMeridian: medicine.target,
        dosage: '9g'
      }]
    }));
  };

  const removeHerbalMedicine = (category: 'overall' | 'local' | 'functional', index: number) => {
    setHerbalPrescription((prev) => ({
      ...prev,
      [category]: prev[category].filter((_, i) => i !== index)
    }));
  };

  const addAcupuncturePoint = (category: 'overall' | 'local' | 'functional', point: typeof acupuncturePoints[0]) => {
    setAcupuncturePrescription((prev) => ({
      ...prev,
      [category]: [...prev[category], { 
        name: point.name, 
        effect: point.effect,
        targetMeridian: point.target
      }]
    }));
  };

  const removeAcupuncturePoint = (category: 'overall' | 'local' | 'functional', index: number) => {
    setAcupuncturePrescription((prev) => ({
      ...prev,
      [category]: prev[category].filter((_, i) => i !== index)
    }));
  };

  const updateDosage = (category: 'overall' | 'local' | 'functional', index: number, dosage: string) => {
    setHerbalPrescription((prev) => ({
      ...prev,
      [category]: prev[category].map((item, i) => i === index ? { ...item, dosage } : item)
    }));
  };

  const savePrescription = () => {
    const prescription: PrescriptionType = {
      id: Math.random().toString(36).substr(2, 9),
      type: activeTab as 'herbal' | 'acupuncture',
      overallFormula: activeTab === 'herbal' ? herbalPrescription.overall : acupuncturePrescription.overall,
      localFormula: activeTab === 'herbal' ? herbalPrescription.local : acupuncturePrescription.local,
      functionalFormula: activeTab === 'herbal' ? herbalPrescription.functional : acupuncturePrescription.functional
    };
    setCurrentPrescription(prescription);
  };

  const generatePatientCard = () => {
    setShowPatientCard(true);
  };

  if (!currentPatient) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">处方管理</h2>
          <p className="text-gray-500 mt-1">切脉三方结构，生成患者解读卡</p>
        </div>
        <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
          <CardContent className="p-12 text-center">
            <User className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">请先完成四诊记录后再开处方</p>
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
          <h2 className="text-2xl font-bold text-gray-800">处方管理</h2>
          <p className="text-gray-500 mt-1">患者：{currentPatient.name}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={generatePatientCard} className="gap-2">
            <FileText className="w-4 h-4 text-amber-500" />
            生成解读卡
          </Button>
          <Button onClick={savePrescription} className="bg-gradient-to-r from-amber-500 to-red-500 text-white gap-2">
            <Save className="w-4 h-4" />
            保存处方
          </Button>
        </div>
      </div>

      {/* 辨证结果展示 */}
      {currentSyndrome && (
        <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="font-medium text-gray-700">辨证结果</span>
            </div>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-gray-500">整体状态：</span>
                <span className="font-medium text-gray-800">{currentSyndrome.overallState}</span>
              </div>
              <div>
                <span className="text-gray-500">核心病机：</span>
                <span className="font-medium text-gray-800">{currentSyndrome.corePathogenesis}</span>
              </div>
              <div>
                <span className="text-gray-500">治则：</span>
                <span className="font-medium text-gray-800">{currentSyndrome.prescriptionDirection}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-white/70">
          <TabsTrigger value="herbal" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white gap-2">
            <Pill className="w-4 h-4" />
            中药处方
          </TabsTrigger>
          <TabsTrigger value="acupuncture" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white gap-2">
            <Activity className="w-4 h-4" />
            针灸处方
          </TabsTrigger>
        </TabsList>

        {/* 中药处方 */}
        <TabsContent value="herbal" className="mt-4">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* 处方编辑区 */}
            <div className="space-y-4">
              {/* 整体基本方 */}
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center">1</span>
                    整体基本方
                    <span className="text-xs font-normal text-gray-500">← 四部脉状态</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {herbalPrescription.overall.length > 0 ? (
                    <div className="space-y-2">
                      {herbalPrescription.overall.map((item, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg">
                          <span className="font-medium text-gray-800">{item.name}</span>
                          <Input
                            value={item.dosage}
                            onChange={(e) => updateDosage('overall', index, e.target.value)}
                            className="w-16 h-7 text-sm"
                          />
                          <span className="text-xs text-gray-500 flex-1">{item.effect}</span>
                          <button
                            onClick={() => removeHerbalMedicine('overall', index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 text-center py-4">点击右侧药材添加</p>
                  )}
                </CardContent>
              </Card>

              {/* 局部对症方 */}
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center">2</span>
                    局部对症方
                    <span className="text-xs font-normal text-gray-500">← 主诉定位</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {herbalPrescription.local.length > 0 ? (
                    <div className="space-y-2">
                      {herbalPrescription.local.map((item, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-orange-50 rounded-lg">
                          <span className="font-medium text-gray-800">{item.name}</span>
                          <Input
                            value={item.dosage}
                            onChange={(e) => updateDosage('local', index, e.target.value)}
                            className="w-16 h-7 text-sm"
                          />
                          <span className="text-xs text-gray-500 flex-1">{item.effect}</span>
                          <button
                            onClick={() => removeHerbalMedicine('local', index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 text-center py-4">点击右侧药材添加</p>
                  )}
                </CardContent>
              </Card>

              {/* 功能调理方 */}
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">3</span>
                    功能调理方
                    <span className="text-xs font-normal text-gray-500">← 吃喝拉撒睡</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {herbalPrescription.functional.length > 0 ? (
                    <div className="space-y-2">
                      {herbalPrescription.functional.map((item, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-red-50 rounded-lg">
                          <span className="font-medium text-gray-800">{item.name}</span>
                          <Input
                            value={item.dosage}
                            onChange={(e) => updateDosage('functional', index, e.target.value)}
                            className="w-16 h-7 text-sm"
                          />
                          <span className="text-xs text-gray-500 flex-1">{item.effect}</span>
                          <button
                            onClick={() => removeHerbalMedicine('functional', index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 text-center py-4">点击右侧药材添加</p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* 药材选择区 */}
            <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
              <CardHeader>
                <CardTitle className="text-base">药材库</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {herbalMedicines.map((medicine) => (
                    <div
                      key={medicine.name}
                      className="p-3 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-800">{medicine.name}</span>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => addHerbalMedicine('overall', medicine)}
                            className="w-5 h-5 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center"
                            title="添加到整体方"
                          >
                            1
                          </button>
                          <button
                            onClick={() => addHerbalMedicine('local', medicine)}
                            className="w-5 h-5 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center"
                            title="添加到对症方"
                          >
                            2
                          </button>
                          <button
                            onClick={() => addHerbalMedicine('functional', medicine)}
                            className="w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center"
                            title="添加到调理方"
                          >
                            3
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">{medicine.effect}</p>
                      <p className="text-xs text-amber-600">→ {medicine.pulse}脉</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 针灸处方 */}
        <TabsContent value="acupuncture" className="mt-4">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* 处方编辑区 */}
            <div className="space-y-4">
              {/* 整体基本方 */}
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center">1</span>
                    整体基本方
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {acupuncturePrescription.overall.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {acupuncturePrescription.overall.map((item, index) => (
                        <Badge key={index} className="px-3 py-2 bg-amber-100 text-amber-800 flex items-center gap-2">
                          <span>{item.name}</span>
                          <span className="text-xs text-amber-600">{item.effect}</span>
                          <button
                            onClick={() => removeAcupuncturePoint('overall', index)}
                            className="text-amber-600 hover:text-amber-800"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 text-center py-4">点击右侧穴位添加</p>
                  )}
                </CardContent>
              </Card>

              {/* 局部对症方 */}
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center">2</span>
                    局部对症方
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {acupuncturePrescription.local.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {acupuncturePrescription.local.map((item, index) => (
                        <Badge key={index} className="px-3 py-2 bg-orange-100 text-orange-800 flex items-center gap-2">
                          <span>{item.name}</span>
                          <span className="text-xs text-orange-600">{item.effect}</span>
                          <button
                            onClick={() => removeAcupuncturePoint('local', index)}
                            className="text-orange-600 hover:text-orange-800"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 text-center py-4">点击右侧穴位添加</p>
                  )}
                </CardContent>
              </Card>

              {/* 功能调理方 */}
              <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">3</span>
                    功能调理方
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {acupuncturePrescription.functional.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {acupuncturePrescription.functional.map((item, index) => (
                        <Badge key={index} className="px-3 py-2 bg-red-100 text-red-800 flex items-center gap-2">
                          <span>{item.name}</span>
                          <span className="text-xs text-red-600">{item.effect}</span>
                          <button
                            onClick={() => removeAcupuncturePoint('functional', index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 text-center py-4">点击右侧穴位添加</p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* 穴位选择区 */}
            <Card className="bg-white/70 backdrop-blur-sm border-amber-100">
              <CardHeader>
                <CardTitle className="text-base">穴位库</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {acupuncturePoints.map((point) => (
                    <div
                      key={point.name}
                      className="p-3 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-800">{point.name}</span>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => addAcupuncturePoint('overall', point)}
                            className="w-5 h-5 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center"
                          >
                            1
                          </button>
                          <button
                            onClick={() => addAcupuncturePoint('local', point)}
                            className="w-5 h-5 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center"
                          >
                            2
                          </button>
                          <button
                            onClick={() => addAcupuncturePoint('functional', point)}
                            className="w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center"
                          >
                            3
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">{point.effect}</p>
                      <p className="text-xs text-amber-600">→ {point.pulse}脉</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* 患者解读卡对话框 */}
      <Dialog open={showPatientCard} onOpenChange={setShowPatientCard}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-500" />
              患者解读卡
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-200">
              <h3 className="font-bold text-gray-800 mb-2">{currentPatient?.name} 的调理方案</h3>
              <p className="text-sm text-gray-600">
                <span className="font-medium">诊断：</span>{currentSyndrome?.overallState}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">病机：</span>{currentSyndrome?.corePathogenesis}
              </p>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-gray-700">处方说明</h4>
              {(activeTab === 'herbal' ? herbalPrescription.overall : acupuncturePrescription.overall).length > 0 && (
                <div className="p-3 bg-amber-50 rounded-lg">
                  <p className="text-sm font-medium text-amber-800">整体调理</p>
                  <p className="text-xs text-gray-600 mt-1">
                    调和整体气血，改善体质
                  </p>
                </div>
              )}
              {(activeTab === 'herbal' ? herbalPrescription.local : acupuncturePrescription.local).length > 0 && (
                <div className="p-3 bg-orange-50 rounded-lg">
                  <p className="text-sm font-medium text-orange-800">针对症状</p>
                  <p className="text-xs text-gray-600 mt-1">
                    缓解当前主要不适
                  </p>
                </div>
              )}
              {(activeTab === 'herbal' ? herbalPrescription.functional : acupuncturePrescription.functional).length > 0 && (
                <div className="p-3 bg-red-50 rounded-lg">
                  <p className="text-sm font-medium text-red-800">功能支持</p>
                  <p className="text-xs text-gray-600 mt-1">
                    改善睡眠、食欲等日常功能
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-gray-700">生活建议</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" />
                  晚餐七分饱，忌生冷油腻
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" />
                  保持情绪舒畅，避免过度劳累
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" />
                  按时服药，注意观察身体变化
                </li>
              </ul>
            </div>

            <Button 
              className="w-full bg-gradient-to-r from-amber-500 to-red-500 text-white gap-2"
              onClick={() => setShowPatientCard(false)}
            >
              <Send className="w-4 h-4" />
              发送至微信
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
