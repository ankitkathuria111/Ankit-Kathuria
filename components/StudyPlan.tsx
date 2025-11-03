
import React from 'react';
import { studyPlan } from '../data/studyPlanData';
import { CompletedTasks, SubjectColors } from '../types';

interface StudyPlanProps {
  completedTasks: CompletedTasks;
  handleTaskToggle: (day: number, taskIndex: number) => void;
}

const StudyPlan: React.FC<StudyPlanProps> = ({ completedTasks, handleTaskToggle }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h2 className="text-3xl font-bold text-slate-800 mb-6">60-Day Study Plan</h2>
      <div className="space-y-6">
        {studyPlan.map((day) => {
          const dayKey = `day-${day.day}`;
          const isDayComplete = day.tasks.every((_, taskIndex) => !!completedTasks[`${day.day}-${taskIndex}`]);
          
          return (
            <div key={dayKey} className={`bg-white p-6 rounded-xl shadow-md transition-all duration-300 ${isDayComplete ? 'opacity-60' : ''}`}>
              <div className="flex justify-between items-center mb-4">
                <h3 className={`text-xl font-bold ${day.isRevisionDay ? 'text-indigo-600' : 'text-slate-800'}`}>
                  Day {day.day}
                </h3>
                {isDayComplete && (
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    Completed
                  </span>
                )}
              </div>
              <ul className="space-y-4">
                {day.tasks.map((task, taskIndex) => (
                  <li key={taskIndex} className="flex items-center">
                    <div className="flex items-center h-5">
                      <input
                        id={`${day.day}-${taskIndex}`}
                        type="checkbox"
                        checked={!!completedTasks[`${day.day}-${taskIndex}`]}
                        onChange={() => handleTaskToggle(day.day, taskIndex)}
                        className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label
                        htmlFor={`${day.day}-${taskIndex}`}
                        className={`font-medium text-slate-700 cursor-pointer ${
                          completedTasks[`${day.day}-${taskIndex}`] ? 'line-through text-slate-400' : ''
                        }`}
                      >
                         <span className={`${SubjectColors[task.subject]} text-white text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full`}>{task.subject}</span>
                        {task.topic}
                      </label>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudyPlan;
