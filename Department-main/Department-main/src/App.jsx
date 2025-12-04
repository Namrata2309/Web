import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'; // ✅ import Navigate
import Sidebar from './components/Sidebar';
import Breadcrumb from './components/Breadcrumb';

import {
  AboutDepartment,
  VisionMission,
  Achievements,
  Events,
  Laboratories,
  Staff,
  StudentOrg,
  Gallery,
  ToppersList,
  LearningMaterial,
  Timetable,
  Syllabus,
  ResultAnalysis
} from './pages';

const App = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6">
        <Breadcrumb />
        <div className="mt-4 bg-white shadow-md rounded-lg p-6">
          <Routes>
            
            <Route path="/department/computer" element={<Navigate to="/department/computer/about" replace />} />

          
            <Route path="/department/computer/about" element={<AboutDepartment />} />
            <Route path="/department/computer/vision" element={<VisionMission />} />
            <Route path="/department/computer/achievements" element={<Achievements />} />
            <Route path="/department/computer/events" element={<Events />} />
            <Route path="/department/computer/labs" element={<Laboratories />} />
            <Route path="/department/computer/staff" element={<Staff />} />
            <Route path="/department/computer/student-org" element={<StudentOrg />} />
            <Route path="/department/computer/gallery" element={<Gallery />} />
            <Route path="/department/computer/toppers" element={<ToppersList />} />
            <Route path="/department/computer/learning" element={<LearningMaterial />} />
            <Route path="/department/computer/timetable" element={<Timetable />} />
            <Route path="/department/computer/syllabus" element={<Syllabus />} />
            <Route path="/department/computer/result" element={<ResultAnalysis />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default App;
