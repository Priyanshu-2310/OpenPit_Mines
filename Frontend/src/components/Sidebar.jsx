import React from "react";
import {
  Home,
  Database,
  BarChart3,
  FileSpreadsheet,
  Cpu,
  AlertTriangle,
  Users,
  MessageSquare,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react";

const Sidebar = ({currentUser}) => {
  console.log(currentUser)
  return (
    <aside className="w-72 bg-zinc-800  no-scrollbar text-white overflow-y-auto shadow-lg h-screen p-4 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 px-2 mb-6">
            <img className="h-10" src="/images/logo.png" />
      </div>

      {/* Main */}
      <p className="text-xs uppercase text-gray-400 mb-2">Main</p>
      <ul className="space-y-2 mb-4">
        <li className="flex items-center gap-3 p-2 rounded-lg bg-green-100 text-green-700 cursor-pointer">
          <Home size={18} /> Dashboard
        </li>
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-700 cursor-pointer">
          <Database size={18} /> Mines
        </li>
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-700 cursor-pointer">
          <Cpu size={18} /> Rockfall Prediction
        </li>
      </ul>

      {/* Data & Analytics */}
      <p className="text-xs uppercase text-gray-400 mb-2">Data & Analytics</p>
      <ul className="space-y-2 mb-4">
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-700 cursor-pointer">
          <BarChart3 size={18} /> Sensor Data
        </li>
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-700 cursor-pointer">
          <FileSpreadsheet size={18} /> Reports
        </li>
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-700 cursor-pointer">
          <Database size={18} /> Drone Uploads
        </li>
      </ul>

      {/* Operations */}
      <p className="text-xs uppercase text-gray-400 mb-2">Operations</p>
      <ul className="space-y-2 mb-4">
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-700 cursor-pointer">
          <AlertTriangle size={18} /> Alerts
        </li>
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-700 cursor-pointer">
          <Cpu size={18} /> Maintenance Logs
        </li>
      </ul>

      {/* Collaboration */}
      <p className="text-xs uppercase text-gray-400 mb-2">Collaboration</p>
      <ul className="space-y-2 mb-4">
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-700 cursor-pointer">
          <Users size={18} /> Team
        </li>
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-700 cursor-pointer">
          <MessageSquare size={18} /> Messages
        </li>
      </ul>

      {/* System */}
      <p className="text-xs uppercase text-gray-400 mb-2">System</p>
      <ul className="space-y-2">
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-700 cursor-pointer">
          <Settings size={18} /> Settings
        </li>
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-700 cursor-pointer">
          <HelpCircle size={18} /> Help
        </li>
        <li className="flex items-center gap-3 p-2 rounded-lg hover:bbg-zinc-700 cursor-pointer">
          <LogOut size={18} /> Logout
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
