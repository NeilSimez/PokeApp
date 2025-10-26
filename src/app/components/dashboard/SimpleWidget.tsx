import React from "react";

import Link from "next/link";

interface Props {
  title: string;
  subtitle?: string;
  label?: string;
  icon?: React.ReactNode;
  href: string;
}
export const SimpleWidget = ({ title, subtitle, label, icon, href }: Props) => {
  return (
    <div className="bg-white shadow-2xl p-6 sm:min-w-[30%] min-w-full rounded-2xl border border-gray-100 mx-3 transition-all hover:scale-105">
      <div className="flex flex-col">
        <div>
          <h2 className="font-bold text-gray-700 text-center text-lg">
            {label}
          </h2>
        </div>

        <div className="my-4">
          <div className="flex flex-row items-center justify-center space-x-4">
            <div id="icon" className="flex items-center justify-center">
              {icon}
            </div>
            <div id="temp" className="text-center">
              <h4 className="text-5xl font-semibold">{title}</h4>
              <p className="text-sm text-gray-500">{subtitle}</p>
            </div>
          </div>
        </div>

        <div className="w-full text-right border-t border-gray-200 mt-3 pt-2">
          <Link
            href={href}
            className="text-indigo-600 text-xs font-medium hover:underline"
          >
            Más
          </Link>
        </div>
      </div>
    </div>
  );
};
