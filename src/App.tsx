import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import ClassSelection from './pages/ClassSelection';
import ContactUs from './pages/ContactUs';

import SchoolPage from './pages/School';
import Learn from './pages/Learn';
import Noticeboard from './pages/Noticeboard';
import Post from './pages/Post';
import TeacherDashboard from './pages/TeacherDashboard';
import AssignmentGenerator from './pages/AssignmentGenerator';
import QuizGenerator from './pages/QuizGenerator';
import LessonPlanner from './pages/LessonPlanner';
import SnapSolve from './pages/SnapSolve';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="select-class" element={<ClassSelection />} />
        <Route path="contact" element={<ContactUs />} />
        <Route path="school" element={<SchoolPage />} />
        <Route path="learn" element={<Learn />} />
        <Route path="noticeboard" element={<Noticeboard />} />
        <Route path="post" element={<Post />} />
        <Route path="teacher" element={<TeacherDashboard />} />
        <Route path="assignment-generator" element={<AssignmentGenerator />} />
        <Route path="quiz-generator" element={<QuizGenerator />} />
        <Route path="lesson-planner" element={<LessonPlanner />} />
        <Route path="snap-solve" element={<SnapSolve />} />
      </Route>
    </Routes>
  );
}

export default App;
