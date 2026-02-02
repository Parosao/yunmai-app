import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { Appointments } from '@/sections/Appointments';
import { Preparation } from '@/sections/Preparation';
import { Diagnosis } from '@/sections/Diagnosis';
import { Prescription } from '@/sections/Prescription';
import { FollowUp } from '@/sections/FollowUp';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [activeTab, setActiveTab] = useState('appointments');

  const renderContent = () => {
    switch (activeTab) {
      case 'appointments':
        return <Appointments />;
      case 'preparation':
        return <Preparation />;
      case 'diagnosis':
        return <Diagnosis />;
      case 'prescription':
        return <Prescription />;
      case 'followup':
        return <FollowUp />;
      default:
        return <Appointments />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
      <Toaster />
    </Layout>
  );
}

export default App;
