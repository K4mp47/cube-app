import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="flex items-center justify-between px-4 py-1 bg-[#000000] border-t border-[#2d2d2d] text-[10px] uppercase tracking-wider text-[#969896]">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <span className="text-[#81a2be]">node</span>
          <span className="opacity-40">◀</span>
          <span className="text-[#b294bb]">-zsh</span>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-1">
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
            />
          </svg>
          <span>~/projects/cube</span>
        </div>
        <div className="flex items-center space-x-1">
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
          <span>main*</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
