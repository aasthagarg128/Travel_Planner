import { ChevronDown, LogOut, Settings, User as UserIcon } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/authSlice';
import type { User } from '@/types';

export function ProfileDropdown({ user }: { user: User }) {
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <span className="text-sm font-medium">{user.name}</span>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </button>

      {open && (
        <div
          className="absolute right-0 z-40 mt-2 w-48 rounded-md border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-800 dark:bg-slate-900"
          onMouseLeave={() => setOpen(false)}
        >
          <Link to="/profile" className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
            <UserIcon className="h-4 w-4" /> Profile
          </Link>
          <Link to="/settings" className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
            <Settings className="h-4 w-4" /> Settings
          </Link>
          <button
            onClick={() => dispatch(logout())}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-red-600 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      )}
    </div>
  );
}
