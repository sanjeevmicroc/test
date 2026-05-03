"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToast } from '@multi-zones-nextjs/ui';


export default function DashboardPage() {

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  const router = useRouter();

  const menuItems = [
    {
      label: "Pending Services",
      icon: "/2.jpg",
      disabled: false,
      color: "text-red-500",
      url: "/pending-services"
    },
    {
      label: "Pending Request",
      icon: "/1.png",
      disabled: false,
      color: "text-yellow-500",
      url: "/pending-request"
    },

  ];


  //   useEffect(() => {
  //     // Check authentication first
  //     fetch('/api/auth')
  //       .then(res => res.json())
  //       .then(data => {
  //         if (!data.authenticated) {
  //           router.push('/');
  //         } else {
  //           setUser(data.user);
  //           setAuthChecked(true);
  //         }
  //       })
  //       .catch(() => {
  //         router.push('/');
  //       });
  //   }, [router]);
  // 
  //   useEffect(() => {
  //     if (!authChecked) return;
  // 
  //     setLoading(false);
  //   }, [authChecked]);





  return (
    <>
      <section className="mt-10">
        <div className="max-w-3xl mx-auto w-full">
          <img
            src="/despatch_app_logo.jpg"
            alt="Testimonial"
            className="mx-auto object-cover object-top w-1/2"
          />
        </div>
        <div className="grid grid-cols-4 gap-x-12 gap-y-8 mt-8">
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                onClick={() => router.push(item.url)}
                className={`relative border border-zinc-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50
          ${menuItems.length === 2 && index === 0 ? 'col-start-2' : ''}`}
              >
                <div className="relative">
                  <img src={Icon} alt={item.label} className="w-32 h-32" />

                  {item.disabled && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-1 bg-red-500 rotate-[-25deg] absolute rounded-full" />
                    </div>
                  )}
                </div>

                <span className="mt-2 text-sm text-gray-700 font-bold">{item.label}</span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}