import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuthStore } from './features/auth/AuthStore';
import { TemplateGallery } from './features/templates/TemplateGallery';
import { Profile } from './features/profile/Profile';
import { Settings } from './features/settings/Settings';
import { Layout } from './components/Layout';
import { Dashboard } from './features/dashboard/Dashboard';
import { CanvasStage } from './features/editor/CanvasStage';

function App() {
  const { loginGuest } = useAuthStore();

  useEffect(() => {
    loginGuest();
  }, [loginGuest]);

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="templates" element={<TemplateGallery />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Editor is outside the main layout for full screen experience */}
      <Route path="/editor/:id" element={<CanvasStage />} />
    </Routes>
  );
}

export default App;
