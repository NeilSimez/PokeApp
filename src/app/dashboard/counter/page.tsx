import { CardCounter } from "../../../shoping-card";

export const metadata = {
  title: "Counter",
  description: "Counter Car shop",
};

export default function CounterPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <span>Productos en el carrito</span>
      <CardCounter value={10} />
    </div>
  );
}
