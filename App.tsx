
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Sidebar, { MobileNav } from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StudyPlan from './components/StudyPlan';
import MockTestScheduler from './components/MockTestScheduler';
import { ViewType, CompletedTasks, MockTest, DailyAssessment } from './types';
import useLocalStorage from './hooks/useLocalStorage';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [completedTasks, setCompletedTasks] = useLocalStorage<CompletedTasks>('completedTasks', {});
  const [mockTests, setMockTests] = useLocalStorage<MockTest[]>('mockTests', []);
  const [dailyAssessments, setDailyAssessments] = useLocalStorage<DailyAssessment>('dailyAssessments', {});

  const handleTaskToggle = useCallback((day: number, taskIndex: number) => {
    const key = `${day}-${taskIndex}`;
    setCompletedTasks(prev => ({ ...prev, [key]: !prev[key] }));
  }, [setCompletedTasks]);

  const renderView = () => {
    switch (activeView) {
      case 'plan':
        return <StudyPlan completedTasks={completedTasks} handleTaskToggle={handleTaskToggle} />;
      case 'tests':
        return <MockTestScheduler mockTests={mockTests} setMockTests={setMockTests} />;
      case 'dashboard':
      default:
        return (
          <Dashboard
            completedTasks={completedTasks}
            dailyAssessments={dailyAssessments}
            setDailyAssessments={setDailyAssessments}
            handleTaskToggle={handleTaskToggle}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
            {renderView()}
        </main>
        <MobileNav activeView={activeView} setActiveView={setActiveView} />
      </div>
    </div>
  );
};

export default App;
