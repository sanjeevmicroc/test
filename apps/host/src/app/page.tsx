"use client";
import { useState } from "react";
import { Layout, Card, Button } from '@multi-zones-nextjs/ui';

export default function HomePage() {
  const [password, setPassword] = useState("");
  const [poweredOff, setPoweredOff] = useState(false);

  const handleLogin = () => {
    if (!password.trim()) {
      alert("Please enter your password.");
      return;
    }

    alert("Login Submitted!");
  };

  if (poweredOff) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-white text-4xl font-bold">
        System Powered Off
      </div>
    );
  }
  return (
    <Layout
      title="Al Rawdha Maintenance Services"
      logo="/crest.png"

    >


      <div className="min-h-screen  flex flex-col ">
        <div className="p-10 xs:p-0 mx-auto md:w-full lg:max-w-md">

          <div className="bg-white shadow w-full rounded-lg divide-y divide-gray-200">

            <div className="px-5 py-5 ">
              <div>
                <img src="/maintenance.jpg" alt="Logo" className="m-auto" />
              </div>
              <label className="font-semibold text-sm text-gray-600  block">
                User Id
              </label>
              <select
                className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full"
              >
                <option value="">Choose a User</option>
                <option value="user1">User 1</option>
                <option value="user2">User 2</option>
              </select>
              <label className="font-semibold text-sm text-gray-600  block">
                Password
              </label>
              <input
                type="text"
                className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full"
              />
              <button
                type="button"
                className="transition duration-200 bg-blue-500 hover:bg-blue-600 focus:bg-blue-700 focus:shadow-sm focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 text-white w-full py-2.5 rounded-lg text-sm shadow-sm hover:shadow-md font-semibold text-center inline-block"
              >
                <span className="inline-block mr-2">Login</span>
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




    </Layout>
  );
}