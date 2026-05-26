"use client";

import {
  Bell,
  Menu,
  Search,
} from "lucide-react";

type HeaderProps = {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Header({
  setOpen,
}: HeaderProps) {
  return (
    <header
      className="
        h-[70px]
        md:h-[80px]
        border-b
        border-gray-800
        px-3
        md:px-8
        flex
        items-center
        justify-between
        gap-3
        bg-[#0B1120]
      "
    >
      
      {/* Left */}
      <div className="flex items-center gap-3 flex-1">

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(true)}
          className="
            md:hidden
            bg-[#111827]
            border
            border-gray-700
            p-2
            rounded-xl
          "
        >
          <Menu size={22} className="text-white" />
        </button>

        {/* Search */}
        <div className="relative flex-1 max-w-[400px]">
          
          <Search
            size={18}
            className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-gray-400
            "
          />

          <input
            type="text"
            placeholder="Search files..."
            className="
              w-full
              bg-[#111827]
              border
              border-gray-700
              rounded-xl
              pl-11
              pr-4
              py-3
              outline-none
              text-white
            "
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3 md:gap-5">

        <button
          className="
            relative
            bg-[#111827]
            p-3
            rounded-xl
            border
            border-gray-700
          "
        >
          <Bell size={20} className="text-white" />

          <span
            className="
              absolute
              top-2
              right-2
              w-2
              h-2
              bg-red-500
              rounded-full
            "
          />
        </button>

        <div className="hidden sm:flex items-center gap-3">
          
          <div
            className="
              w-10
              h-10
              rounded-full
              bg-blue-600
              flex
              items-center
              justify-center
              text-white
            "
          >
            A
          </div>

          <div className="hidden lg:block">
            <p className="text-sm text-white font-medium">
              Admin
            </p>

            <p className="text-xs text-gray-400">
              Super Admin
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}