"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Cloud,
  LayoutDashboard,
  Settings,
  Upload,
  Users,
  X,
} from "lucide-react";

type SidebarProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const navItems = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Uploads",
    href: "/admin/uploads",
    icon: Upload,
  },
  {
    name: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

export default function Sidebar({
  open,
  setOpen,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="
            fixed
            inset-0
            bg-black/50
            z-40
            md:hidden
          "
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed
          md:static
          top-0
          left-0
          z-50
          h-screen
          w-[260px]
          bg-[#111827]
          border-r
          border-gray-800
          flex
          flex-col
          transform
          transition-transform
          duration-300
          ${
            open
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >
        
        {/* Top */}
        <div
          className="
            h-[80px]
            flex
            items-center
            justify-between
            px-6
            border-b
            border-gray-800
          "
        >
          
          <div className="flex items-center gap-3">
            
            <div className="bg-blue-600 p-2 rounded-xl">
              <Cloud size={22} className="text-white" />
            </div>

            <div>
              <h1 className="text-white font-bold text-xl">
                CloudSync
              </h1>

              <p className="text-xs text-gray-400">
                Multi Cloud Manager
              </p>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            className="md:hidden"
          >
            <X className="text-white" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-2">
          
          {navItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`
                  flex
                  items-center
                  gap-3
                  p-3
                  rounded-xl
                  transition
                  ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-800 text-gray-300"
                  }
                `}
              >
                <Icon size={20} />

                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}