import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  Patient, 
  Appointment, 
  MedicalRecord, 
  Doctor,
  FourDiagnosis,
  SyndromeDifferentiation,
  Prescription
} from '@/types';

interface AppState {
  // 当前用户
  currentDoctor: Doctor | null;
  setCurrentDoctor: (doctor: Doctor | null) => void;
  
  // 患者列表
  patients: Patient[];
  addPatient: (patient: Patient) => void;
  updatePatient: (id: string, patient: Partial<Patient>) => void;
  
  // 预约列表
  appointments: Appointment[];
  addAppointment: (appointment: Appointment) => void;
  updateAppointment: (id: string, appointment: Partial<Appointment>) => void;
  
  // 病历列表
  records: MedicalRecord[];
  addRecord: (record: MedicalRecord) => void;
  updateRecord: (id: string, record: Partial<MedicalRecord>) => void;
  
  // 当前诊疗
  currentPatient: Patient | null;
  currentAppointment: Appointment | null;
  currentDiagnosis: FourDiagnosis | null;
  currentSyndrome: SyndromeDifferentiation | null;
  currentPrescription: Prescription | null;
  
  setCurrentPatient: (patient: Patient | null) => void;
  setCurrentAppointment: (appointment: Appointment | null) => void;
  setCurrentDiagnosis: (diagnosis: FourDiagnosis | null) => void;
  setCurrentSyndrome: (syndrome: SyndromeDifferentiation | null) => void;
  setCurrentPrescription: (prescription: Prescription | null) => void;
  
  // 重置当前诊疗
  resetCurrentSession: () => void;
}

// 示例数据
const sampleDoctors: Doctor[] = [
  {
    id: '1',
    name: '张医师',
    title: '主治医师',
    specialty: ['脾胃病', '失眠', '妇科'],
    schedule: []
  },
  {
    id: '2',
    name: '李医师',
    title: '副主任医师',
    specialty: ['针灸', '颈肩腰腿痛', '中风康复'],
    schedule: []
  }
];

const samplePatients: Patient[] = [
  {
    id: '1',
    name: '王女士',
    gender: 'female',
    age: 42,
    phone: '138****1234',
    isNew: false,
    lastVisit: '2026-01-20'
  },
  {
    id: '2',
    name: '陈先生',
    gender: 'male',
    age: 35,
    phone: '139****5678',
    isNew: true
  },
  {
    id: '3',
    name: '刘阿姨',
    gender: 'female',
    age: 58,
    phone: '137****9012',
    isNew: false,
    lastVisit: '2026-01-15'
  }
];

const sampleAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    patientName: '王女士',
    doctorId: '1',
    doctorName: '张医师',
    date: '2026-01-27',
    time: '09:00',
    status: 'confirmed',
    mainComplaint: {
      bodyPart: '腹部',
      symptoms: ['胀痛', '消化不良'],
      duration: 7,
      description: '饭后腹胀明显，伴有嗳气'
    }
  },
  {
    id: '2',
    patientId: '2',
    patientName: '陈先生',
    doctorId: '1',
    doctorName: '张医师',
    date: '2026-01-27',
    time: '10:00',
    status: 'pending',
    mainComplaint: {
      bodyPart: '头部',
      symptoms: ['头痛', '失眠'],
      duration: 14,
      description: '工作压力大，入睡困难'
    }
  },
  {
    id: '3',
    patientId: '3',
    patientName: '刘阿姨',
    doctorId: '2',
    doctorName: '李医师',
    date: '2026-01-27',
    time: '14:00',
    status: 'confirmed'
  }
];

export const useAppStore = create<AppState>()(
  persist(
    (set): AppState => ({
      currentDoctor: sampleDoctors[0],
      setCurrentDoctor: (doctor: Doctor | null) => set({ currentDoctor: doctor }),
      
      patients: samplePatients,
      addPatient: (patient: Patient) => set((state: AppState) => ({ 
        patients: [...state.patients, patient] 
      })),
      updatePatient: (id: string, patient: Partial<Patient>) => set((state: AppState) => ({
        patients: state.patients.map((p: Patient) => p.id === id ? { ...p, ...patient } : p)
      })),
      
      appointments: sampleAppointments,
      addAppointment: (appointment: Appointment) => set((state: AppState) => ({ 
        appointments: [...state.appointments, appointment] 
      })),
      updateAppointment: (id: string, appointment: Partial<Appointment>) => set((state: AppState) => ({
        appointments: state.appointments.map((a: Appointment) => a.id === id ? { ...a, ...appointment } : a)
      })),
      
      records: [],
      addRecord: (record: MedicalRecord) => set((state: AppState) => ({ 
        records: [...state.records, record] 
      })),
      updateRecord: (id: string, record: Partial<MedicalRecord>) => set((state: AppState) => ({
        records: state.records.map((r: MedicalRecord) => r.id === id ? { ...r, ...record } : r)
      })),
      
      currentPatient: null,
      currentAppointment: null,
      currentDiagnosis: null,
      currentSyndrome: null,
      currentPrescription: null,
      
      setCurrentPatient: (patient: Patient | null) => set({ currentPatient: patient }),
      setCurrentAppointment: (appointment: Appointment | null) => set({ currentAppointment: appointment }),
      setCurrentDiagnosis: (diagnosis: FourDiagnosis | null) => set({ currentDiagnosis: diagnosis }),
      setCurrentSyndrome: (syndrome: SyndromeDifferentiation | null) => set({ currentSyndrome: syndrome }),
      setCurrentPrescription: (prescription: Prescription | null) => set({ currentPrescription: prescription }),
      
      resetCurrentSession: () => set({
        currentPatient: null,
        currentAppointment: null,
        currentDiagnosis: null,
        currentSyndrome: null,
        currentPrescription: null
      })
    }),
    {
      name: 'tcm-app-storage'
    }
  )
);
