"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const menu = [
    { name: "Dashboard", path: "/dashboard"},
    { name: "Add Hotel", path: "/dashboard/add-hotel" },
    { name: "Hotels List", path: "/dashboard/hotelsListing"},
  ];

  return (
    <div>
      {/* Toggle */}
      <div className="p-4 flex justify-between items-center">
         {/* Left: Logo + Brand */}
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="w-25 h-4 rounded-xl overflow-hidden">
              <Image 
                src="/boosterbc.png" 
                alt="BoosterBC Logo" 
                width={164}
                height={164}
                className="w-full h-full object-cover"
              />
            </div>
            
          </Link>

        <button
          className="btn btn-sm btn-square"
          onClick={() => setCollapsed(!collapsed)}
        >
          ☰
        </button>
      </div>

      {/* Menu */}
      <ul className="menu p-4 space-y-2">
        {menu.map((item) => (
          <li key={item.path}>
            <Link
              href={item.path}
              className={`flex items-center gap-3 rounded-lg p-3 ${
                pathname === item.path
                  ? "bg-primary"
                  : "hover:bg-base-300"
              }`}
            >
              
              {!collapsed && <span className="font-medium">{item.name}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}