"use client";
import { User } from "@/src/types";
import {
  Home,
  BarChart3,
  Wallet,
  Users,
  Grid3x3,
  Bell,
  MessageSquare,
  Menu,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "#", icon: Home },
  { label: "Analytics", href: "#", icon: BarChart3 },
  { label: "Revenue", href: "#", icon: Wallet, active: true },
  { label: "CRM", href: "#", icon: Users },
  { label: "Apps", href: "#", icon: Grid3x3 },
];

export function Navbar({ user }: { user: User }) {
  return (
    <nav className="relative top-4 mx-auto w-[calc(100%-5rem)] bg-white rounded-full z-40 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between px-8 py-3">
        <div className="text-xl font-bold text-gray-900 flex-shrink-0">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <rect x="2" y="2" width="6" height="6" />
            <rect x="9" y="2" width="6" height="6" />
            <rect x="16" y="2" width="6" height="6" />
            <rect x="2" y="9" width="6" height="6" />
            <rect x="9" y="9" width="6" height="6" />
            <rect x="16" y="9" width="6" height="6" />
            <rect x="2" y="16" width="6" height="6" />
            <rect x="9" y="16" width="6" height="6" />
            <rect x="16" y="16" width="6" height="6" />
          </svg>
        </div>

        <div className="flex items-center gap-1 flex-1 justify-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  item.active
                    ? "bg-black text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell size={20} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <MessageSquare size={20} className="text-gray-600" />
          </button>
          <button className="flex items-center gap-0 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
              {user?.first_name && user?.last_name
                ? `${user.first_name[0].toUpperCase()}${user.last_name[0].toUpperCase()}`
                : "OO"}
            </div>

            <div className="px-3 py-2 flex items-center justify-center">
              <Menu size={18} className="text-gray-600" />
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
}
