import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import {
  BudgetPage,
  CommandPage,
  HammontonPage,
  LogPage,
  PermitsPage,
  PlaybookPage,
  SchedulePage,
  SitePage,
  TradesPage,
} from "./pages/AllPages";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<CommandPage />} />
        <Route path="/site" element={<SitePage />} />
        <Route path="/hammonton" element={<HammontonPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/budget" element={<BudgetPage />} />
        <Route path="/trades" element={<TradesPage />} />
        <Route path="/permits" element={<PermitsPage />} />
        <Route path="/log" element={<LogPage />} />
        <Route path="/playbook" element={<PlaybookPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
