import { useMemo } from "react";
import type { ExpenseType } from "../types";
import { formatDate } from "../utils";
import AmountDisplay from "./AmountDisplay";
import { categories } from "../data/expenseCategories";

type ExpenseItemPropsType = {
  expense: ExpenseType;
};

const ExpenseItem = ({ expense }: ExpenseItemPropsType) => {
  const categoryInfo = useMemo(() => {
    return categories.find(category => category.id === expense.expenseCategory);
  }, [expense]);

  return (
    <div className="mt-3 bg-white shadow-lg p-10 w-full border-gray-200 border-b flex gap-5 items-center">
      <div>
        <img src={`/icono_${categoryInfo?.icon}.svg`} alt={`Icono ${categoryInfo?.name}`} className="w-20" />
      </div>
      <div className="flex-1 space-y-2">
        <p className="text-sm font-bold uppercase text-slate-500">{categoryInfo?.name}</p>
        <p>{expense.expenseName}</p>
        <p className="text-slate-600 text-sm">{formatDate(expense.expenseDate!.toString())}</p>
      </div>
      <AmountDisplay amount={expense.expenseAmount} />
    </div>
  );
};

export default ExpenseItem;
