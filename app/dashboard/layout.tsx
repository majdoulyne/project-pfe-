"use client";

import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar - Fixed on left */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Navbar - Fixed on top */}
        <Navbar />
        
        {/* Page Content */}
        <main className="flex-1 p-8 bg-base-100">
          {children}
        </main>
      </div>
    </div>
  );
}