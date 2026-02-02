// 中医智能诊疗系统类型定义

// 患者信息
export interface Patient {
  id: string;
  name: string;
  gender: 'male' | 'female';
  age: number;
  phone: string;
  isNew: boolean;
  lastVisit?: string;
}

// 预约信息
export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  mainComplaint?: MainComplaint;
  notes?: string;
}

// 主诉问卷
export interface MainComplaint {
  bodyPart: string;
  symptoms: string[];
  duration: number; // 天数
  description: string;
}

// 四诊信息
export interface FourDiagnosis {
  // 问诊
  inquiry: {
    symptoms: string[]; // 症状标签
    sleep: string;
    appetite: string;
    stool: string;
    urine: string;
    menstruation?: string; // 女性
  };
  // 舌诊
  tongue: {
    color: string;
    coating: string;
    thickness: string;
    toothMarks: boolean;
    cracks: boolean;
  };
  // 四部脉
  fourPulse: {
    renying: { left: number; right: number };
    taiyuan: { left: number; right: number };
    chongyang: { left: number; right: number };
    taixi: { left: number; right: number };
  };
  // 寸口脉
  cunkouPulse: {
    left: {
      cun: { float: number; deep: number };
      guan: { float: number; deep: number };
      chi: { float: number; deep: number };
    };
    right: {
      cun: { float: number; deep: number };
      guan: { float: number; deep: number };
      chi: { float: number; deep: number };
    };
  };
  // 经络巡推
  meridian: {
    points: MeridianPoint[];
  };
}

export interface MeridianPoint {
  name: string;
  x: number;
  y: number;
  level: 1 | 2 | 3; // + / ++ / +++
}

// 辨证结果
export interface SyndromeDifferentiation {
  overallState: string;
  corePathogenesis: string;
  prescriptionDirection: string;
}

// 处方
export interface Prescription {
  id: string;
  type: 'herbal' | 'acupuncture';
  // 整体基本方
  overallFormula: PrescriptionItem[];
  // 局部对症方
  localFormula: PrescriptionItem[];
  // 功能调理方
  functionalFormula: PrescriptionItem[];
  notes?: string;
}

export interface PrescriptionItem {
  name: string;
  dosage?: string;
  effect: string;
  targetMeridian?: string;
}

// 随访
export interface FollowUp {
  id: string;
  patientId: string;
  appointmentId: string;
  indicators: FollowUpIndicator[];
  schedule: {
    day2: boolean;
    day5: boolean;
    day14: boolean;
  };
  responses: FollowUpResponse[];
}

export interface FollowUpIndicator {
  name: string;
  type: 'scale' | 'boolean' | 'text';
  value?: number | boolean | string;
}

export interface FollowUpResponse {
  date: string;
  indicatorName: string;
  value: number | boolean | string;
}

// 病历记录
export interface MedicalRecord {
  id: string;
  patientId: string;
  appointmentId: string;
  date: string;
  doctorId: string;
  diagnosis: FourDiagnosis;
  syndrome: SyndromeDifferentiation;
  prescription: Prescription;
  followUp?: FollowUp;
}

// 医生
export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string[];
  schedule: ScheduleSlot[];
}

export interface ScheduleSlot {
  date: string;
  time: string;
  available: boolean;
}

// 知识库模板
export interface KnowledgeTemplate {
  syndromeType: string;
  inquiryPoints: string[];
  pulseHints: string[];
  commonFormulas: string[];
}
