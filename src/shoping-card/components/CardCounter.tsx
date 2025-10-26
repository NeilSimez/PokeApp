"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/store/index";
import {
  addOne,
  initCounterState,
  substractOne,
} from "@/src/app/store/counter/counterSilice";

interface Props {
  value?: number;
}

export interface Counter {
  method: string;
  count: number;
}

const getApiCounter = async (): Promise<Counter> => {
  const data = await fetch("/api/counter").then((res) => res.json());
  console.log(data);
  return data;
};

export const CardCounter = ({ value = 0 }: Props) => {
  const count = useAppSelector((state) => state.counter.count);
  const dispatch = useAppDispatch();

  // useEffect(() => {
  //   dispatch(initCounterState(value));
  // }, [dispatch, value]);

  useEffect(() => {
    getApiCounter().then(({ count }) => dispatch(initCounterState(count)));
  }, [dispatch]);

  return (
    <>
      <span className="text-9xl">{count}</span>
      <div className="flex">
        <button
          onClick={() => dispatch(substractOne())}
          className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-[100px] mr-2 cursor-pointer"
        >
          -1
        </button>
        <button
          onClick={() => dispatch(addOne())}
          className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-[100px] mr-2 cursor-pointer"
        >
          +1
        </button>
      </div>
    </>
  );
};
