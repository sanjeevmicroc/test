"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useToast } from '@multi-zones-nextjs/ui';

interface User {
  user_id: string;
  name: string;
}

export default function HomePage() {
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loggingIn, setLoggingIn] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { showToast } = useToast();

  useEffect(() => {
    fetch('/api/test-db')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setUsers(data.users);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch users:', err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.user_id.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (user: User) => {
    setSelectedUser(user);
    setSearch("");
    setIsOpen(false);
  };

  const handleLogin = async () => {
    if (!selectedUser || !password.trim()) {
      showToast("Please select a user and enter your password.", "error");
      return;
    }

    setLoggingIn(true);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          userId: selectedUser.user_id,
          password: password
        })
      });
      const data = await res.json();

      if (data.success) {
        showToast(`Welcome ${data.user.name}! Login successful.`, "success");
        console.log('User data:', data.user);
        setTimeout(() =>
          window.location.href = '/dashboard',
          500);
      } else {
        showToast(data.error || "Invalid credentials", "error");
      }
    } catch (err) {
      showToast("Login failed. Please try again.", "error");
      console.error(err);
    } finally {
      setLoggingIn(false);
    }
  };

  return (


    <div className="flex flex-row  items-center justify-around  p-10">

      {/* Section 1: Logo (Left) */}
      <div className="flex justify-center items-center">
        <img src="/despatch_app_logo.jpg" alt="Logo" className="h-32 w-auto" />
      </div>

      {/* Section 2: Login Box (Right) */}
      <div className="w-full sm:max-w-sm md:max-w-md lg:max-w-lg">

        <div className="bg-white  w-full border border-zinc-200 rounded-xl">

          <div className="px-5 py-5 ">
            <img src="/maintenance.jpg" alt="Logo" className="h-32 w-auto m-auto" />
            <div >
              <label className="font-semibold text-sm text-gray-600  block">
                User Id
              </label>
              <div className="relative" ref={dropdownRef}>
                <div
                  onClick={() => !loading && setIsOpen(!isOpen)}
                  className="border rounded-lg px-3 py-2 mt-1 text-sm w-full cursor-pointer bg-white flex justify-between items-center"
                >
                  <span className={selectedUser ? "text-gray-900" : "text-gray-400"}>
                    {loading ? "Loading..." : selectedUser ? `${selectedUser.name} (${selectedUser.user_id})` : "Search or select a user"}
                  </span>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                {isOpen && (
                  <div className="absolute z-10 w-full bg-white border rounded-lg mt-1 shadow-lg max-h-60 overflow-auto">
                    <div className="p-2">
                      <input
                        type="text"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        autoFocus
                      />
                    </div>
                    <div className="max-h-50 overflow-auto">
                      {filteredUsers.length === 0 ? (
                        <div className="px-3 py-2 text-sm text-gray-500">No users found</div>
                      ) : (
                        filteredUsers.map(user => (
                          <div
                            key={user.user_id}
                            onClick={() => handleSelect(user)}
                            className="px-3 py-2 hover:bg-blue-50 cursor-pointer text-sm"
                          >
                            {user.name}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-5">
              <label className="font-semibold text-sm text-gray-600  block">
                Password
              </label>
              <input
                type="password"
                className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loggingIn}
              />
            </div>
            <button
              type="button"
              onClick={handleLogin}
              disabled={loggingIn}
              className="transition duration-200 bg-blue-500 hover:bg-blue-600 focus:bg-blue-700 focus:shadow-sm focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 text-white w-full py-2.5 rounded-lg text-sm shadow-sm hover:shadow-md font-semibold text-center inline-block disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="inline-block mr-2">{loggingIn ? "Logging in..." : "Login"}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-4 h-4 inline-block"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>


        </div>

      </div>


    </div>


  );
}