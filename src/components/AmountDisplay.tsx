import { formatCurrentcy } from "../utils";

type AmountDisplayPropsType = {
  label: string;
  amount: number;
};

const AmountDisplay = ({ label, amount }: AmountDisplayPropsType) => {
  return (
    <p className="text-2xl text-blue-600 font-bold">
      {label}: <span className="font-black text-black">{formatCurrentcy(amount)}</span>
    </p>
  );
};

export default AmountDisplay;
