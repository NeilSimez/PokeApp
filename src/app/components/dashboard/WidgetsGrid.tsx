"use client";

import { IoCartOutline } from "react-icons/io5";
import { SimpleWidget } from "./SimpleWidget";
import { useAppSelector } from "../../store";

export const WidgetsGrid = () => {
  const count = useAppSelector((state) => state.counter.count);
  const widgetItems = [
    {
      title: `${count}`,
      subtitle: "Total",
      label: "Compras",
      icon: <IoCartOutline size={50} className="text-blue-500" />,
      href: "/dashboard/counter",
    },
  ];

  return (
    <div className="flex flex-wrap p-2 items-center justify-center">
      {widgetItems.map((item) => (
        <SimpleWidget key={item.subtitle} {...item} />
      ))}
    </div>
  );
};
