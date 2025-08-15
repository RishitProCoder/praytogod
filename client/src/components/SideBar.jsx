import React from 'react';
import { useClerk, useUser, Protect } from '@clerk/clerk-react'; // ✅ Combined import
import { NavLink } from 'react-router-dom';
import {
  Eraser,
  FileText,
  Hash,
  House,
  Image,
  Scissors,
  SquarePen,
  Users,
  LogOut,
} from 'lucide-react';

const navItems = [
  { to: '/ai', label: 'Dashboard', Icon: House },
  { to: '/ai/write-article', label: 'Write Article', Icon: SquarePen },
  { to: '/ai/blog-titles', label: 'Blog Titles', Icon: Hash },
  { to: '/ai/generate-images', label: 'Generate Images', Icon: Image },
  { to: '/ai/remove-background', label: 'Remove Background', Icon: Eraser },
  { to: '/ai/remove-object', label: 'Remove Object', Icon: Scissors },
  { to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
  { to: '/ai/community', label: 'Community', Icon: Users },
];

const SideBar = ({ sideBar, setSideBar }) => {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();

  return (
    <div
      className={`w-60 bg-white border-r border-gray-200 flex flex-col justify-between items-center 
        max-sm:absolute top-14 bottom-0 ${sideBar ? 'translate-x-0' : 'max-sm:-translate-x-full'} 
        transition-all duration-300 ease-in-out z-50`}
    >
      <div className="my-7 w-full px-4">
        <img
          src={user.imageUrl}
          alt="User Avatar"
          className="w-20 h-20 rounded-full mx-auto object-cover"
        />
        <h1 className="mt-2 text-center font-medium text-gray-800">{user.fullName}</h1>

        <div className="mt-6 space-y-2">
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/ai'}
              onClick={() => setSideBar(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-md transition-all duration-200
                ${isActive
                  ? 'bg-gradient-to-r from-[#3C81F6] to-[#9234EA] text-white'
                  : 'text-gray-700 hover:bg-gray-100'}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                  <span className="text-sm">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Bottom Profile Section */}
      <div className="w-full border-t border-gray-200 p-4 px-7">
        <div className="flex items-center justify-between">
          <div
            onClick={openUserProfile}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img
              src={user.imageUrl}
              className="w-10 h-10 rounded-full object-cover"
              alt="avatar"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold text-gray-800">
                {user.fullName}
              </span>
              <span className="text-xs text-gray-500">
                <Protect plan="premium" fallback="Free">Premium</Protect> Plan
              </span>
            </div>
          </div>

          {/* Right-side Icon */}
          <LogOut
            onClick={signOut}
            className="w-5 text-gray-400 hover:text-gray-700 transition cursor-pointer"
          />
        </div>
      </div>
    </div> // ✅ This line was missing!
  );
};

export default SideBar;
