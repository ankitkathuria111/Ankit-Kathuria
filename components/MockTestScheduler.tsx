
import React, { useState } from 'react';
import { MockTest, Subject } from '../types';
import { CalendarIcon, PlusIcon, TrashIcon } from './icons';

interface MockTestSchedulerProps {
  mockTests: MockTest[];
  setMockTests: (tests: MockTest[]) => void;
}

const MockTestScheduler: React.FC<MockTestSchedulerProps> = ({ mockTests, setMockTests }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTestSubject, setNewTestSubject] = useState<Subject>(Subject.FR);
  const [newTestDate, setNewTestDate] = useState('');

  const handleAddTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTestDate) {
      const newTest: MockTest = {
        id: new Date().toISOString(),
        subject: newTestSubject,
        date: newTestDate,
      };
      setMockTests([...mockTests, newTest].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
      setIsModalOpen(false);
      setNewTestDate('');
    }
  };

  const handleDeleteTest = (id: string) => {
    setMockTests(mockTests.filter(test => test.id !== id));
  };
  
  const subjectsForTest = Object.values(Subject).filter(s => s !== Subject.REVISION);

  return (
    <>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-slate-800">Mock Test Scheduler</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition-colors"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Schedule Test
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          {mockTests.length > 0 ? (
            <ul className="divide-y divide-slate-200">
              {mockTests.map(test => (
                <li key={test.id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <div>
                    <p className="font-semibold text-slate-800">{test.subject}</p>
                    <p className="text-sm text-slate-500 flex items-center mt-1">
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      {new Date(test.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteTest(test.id)}
                    className="mt-2 sm:mt-0 text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 transition-colors"
                    aria-label="Delete test"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-12">
              <CalendarIcon className="h-12 w-12 mx-auto text-slate-300" />
              <h3 className="mt-2 text-lg font-medium text-slate-800">No mock tests scheduled</h3>
              <p className="mt-1 text-sm text-slate-500">Click 'Schedule Test' to add your first mock test.</p>
            </div>
          )}
        </div>
      </div>
      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-30 flex justify-center items-center p-4">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Schedule a New Mock Test</h3>
            <form onSubmit={handleAddTest}>
              <div className="mb-4">
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                <select
                  id="subject"
                  value={newTestSubject}
                  onChange={(e) => setNewTestSubject(e.target.value as Subject)}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                  {subjectsForTest.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="mb-6">
                <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                <input
                  type="date"
                  id="date"
                  value={newTestDate}
                  onChange={(e) => setNewTestDate(e.target.value)}
                  className="mt-1 block w-full pl-3 pr-4 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                  required
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-slate-100 text-slate-700 font-semibold px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition-colors"
                >
                  Add Test
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default MockTestScheduler;
