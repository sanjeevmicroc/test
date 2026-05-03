import React from 'react';

interface FooterProps {
  companyName?: string;
  year?: number;
}

export function Footer({ companyName = "Microcenter, Bahrain", year = new Date().getFullYear() }: FooterProps) {
  return (
    <></>
    //     <footer className="fixed bottom-0 left-0 right-0 bg-[#000] border-t border-gray-200 py-3 px-6">
    //       <div className="flex justify-between items-center text-sm text-[#fff]">
    //         <span>Copyright  &copy;  {companyName}.</span>
    // 
    //       </div>
    //     </footer>
  );
}