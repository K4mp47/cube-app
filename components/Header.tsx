import React from "react";

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between px-4 py-2 bg-[#000000] border-b border-[#2d2d2d] text-xs text-[#969896]">
      <div className="flex items-center space-x-2">
        <div className="flex space-x-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
        <span className="ml-4 opacity-60">⌥⌘1</span>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 font-bold tracking-widest uppercase opacity-80">
        cursor agent
      </div>
      <div className="flex items-center space-x-4">
        <span>v1.0.0-release</span>
      </div>
    </header>
  );
};

export default Header;
