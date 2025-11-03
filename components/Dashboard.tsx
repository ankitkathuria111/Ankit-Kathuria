
import React from 'react';
import { studyPlan } from '../data/studyPlanData';
import { ConfidenceLevel, DailyAssessment, Subject, SubjectColors, CompletedTasks, StudyDay } from '../types';
import ProgressBar from './ProgressBar';

interface DashboardProps {
  completedTasks: CompletedTasks;
  dailyAssessments: DailyAssessment;
  setDailyAssessments: (assessments: DailyAssessment) => void;
  handleTaskToggle: (day: number, taskIndex: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ completedTasks, dailyAssessments, setDailyAssessments, handleTaskToggle }) => {
  const totalTasks = studyPlan.reduce((acc, day) => acc + day.tasks.length, 0);
  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const overallProgress = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const findCurrentDay = (): StudyDay | null => {
    for (const day of studyPlan) {
      const allTasksDone = day.tasks.every((_, taskIndex) => completedTasks[`${day.day}-${taskIndex}`]);
      if (!allTasksDone) {
        return day;
      }
    }
    return studyPlan[studyPlan.length -1]; // If all are done, show the last day
  };

  const currentDay = findCurrentDay();

  const handleConfidenceSelect = (level: ConfidenceLevel) => {
    if (currentDay) {
      setDailyAssessments({ ...dailyAssessments, [currentDay.day]: level });
    }
  };
  
  const subjects = Object.values(Subject);
  const subjectProgress: Record<Subject, {completed: number, total: number}> = subjects.reduce((acc, subj) => {
      acc[subj] = { completed: 0, total: 0 };
      return acc;
  }, {} as Record<Subject, {completed: number, total: number}>);

  studyPlan.forEach(day => {
    day.tasks.forEach((task, index) => {
        subjectProgress[task.subject].total++;
        if (completedTasks[`${day.day}-${index}`]) {
            subjectProgress[task.subject].completed++;
        }
    });
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-slate-800 mb-1">Welcome Back!</h2>
            <p className="text-slate-500 mb-4">Your journey to success continues. Stay focused!</p>
            <h3 className="text-lg font-semibold text-slate-700 mb-2">Overall Progress</h3>
            <div className="flex items-center gap-4">
              <ProgressBar progress={overallProgress} />
              <span className="font-bold text-blue-600 text-lg">{overallProgress}%</span>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col justify-center items-center">
            <h3 className="text-lg font-semibold text-slate-700 mb-2">Tasks Completed</h3>
            <p className="text-4xl font-bold text-slate-800">{completedCount}<span className="text-xl text-slate-500 font-medium">/{totalTasks}</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Today's Plan (Day {currentDay?.day})</h3>
          {currentDay ? (
            <ul className="space-y-3">
              {currentDay.tasks.map((task, index) => (
                <li key={index} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`task-${currentDay.day}-${index}`}
                    checked={!!completedTasks[`${currentDay.day}-${index}`]}
                    onChange={() => handleTaskToggle(currentDay.day, index)}
                    className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor={`task-${currentDay.day}-${index}`} className="ml-3 text-slate-700">
                    <span className={`${SubjectColors[task.subject]} text-white text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full`}>{task.subject}</span>
                    {task.topic}
                  </label>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500">Congratulations! You have completed the study plan.</p>
          )}
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Daily Self-Assessment</h3>
          <p className="text-slate-500 mb-4">How confident are you with today's topics?</p>
          <div className="flex space-x-2">
            {[ConfidenceLevel.Low, ConfidenceLevel.Medium, ConfidenceLevel.High].map(level => (
              <button
                key={level}
                onClick={() => handleConfidenceSelect(level)}
                className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all duration-200 ${
                  dailyAssessments[currentDay?.day || 0] === level
                    ? 'text-white ' + (level === ConfidenceLevel.Low ? 'bg-red-500' : level === ConfidenceLevel.Medium ? 'bg-yellow-500' : 'bg-green-500')
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Subject-wise Progress</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
            {subjects.filter(s => subjectProgress[s].total > 0).map(subject => {
                const { completed, total } = subjectProgress[subject];
                const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
                return (
                    <div key={subject}>
                        <div className="flex justify-between items-baseline mb-1">
                            <h4 className="text-sm font-semibold text-slate-600">{subject}</h4>
                            <span className="text-sm font-bold text-slate-500">{progress}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                            <div className={`${SubjectColors[subject]} h-2 rounded-full`} style={{width: `${progress}%`}}></div>
                        </div>
                    </div>
                )
            })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
