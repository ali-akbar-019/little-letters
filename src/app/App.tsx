import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Shell } from './Shell';
import { TitlePage } from '../pages/TitlePage';
import { VillagePage } from '../pages/VillagePage';
import { LocationPage } from '../pages/LocationPage';
import { PostOfficePage } from '../pages/PostOfficePage';
import { JournalPage } from '../pages/JournalPage';
import { KeepsakesPage } from '../pages/KeepsakesPage';
import { VillagerPage } from '../pages/VillagerPage';
import { SettingsPage } from '../pages/SettingsPage';

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<TitlePage />} />
        <Route element={<Shell />}>
          <Route path="/village" element={<VillagePage />} />
          <Route path="/village/:locationId" element={<LocationPage />} />
          <Route path="/post-office" element={<PostOfficePage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/villagers/:villagerId" element={<VillagerPage />} />
          <Route path="/keepsakes" element={<KeepsakesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
