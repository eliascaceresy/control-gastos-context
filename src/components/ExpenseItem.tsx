import { useMemo } from "react";
import { LeadingActions, SwipeableList, SwipeableListItem, SwipeAction, TrailingActions } from "react-swipeable-list";
import type { ExpenseType } from "../types";
import { formatDate } from "../utils";
import AmountDisplay from "./AmountDisplay";
import { categories } from "../data/expenseCategories";
import { useBudget } from "../hooks/useBudget";

import "react-swipeable-list/dist/styles.css";

type ExpenseItemPropsType = {
  expense: ExpenseType;
};

const ExpenseItem = ({ expense }: ExpenseItemPropsType) => {
  const { dispatch } = useBudget();

  const categoryInfo = useMemo(() => {
    return categories.find(category => category.id === expense.expenseCategory);
  }, [expense]);

  const leadingActions = () => (
    <LeadingActions>
      <SwipeAction
        onClick={() => {
          dispatch({ type: "EDIT_EXPENSE", payload: { expense } });
        }}
      >
        Editar
      </SwipeAction>
    </LeadingActions>
  );

  const trailingActions = () => (
    <TrailingActions>
      <SwipeAction
        destructive={true}
        onClick={() => {
          dispatch({ type: "DELETE_EXPENSE", payload: { expenseId: expense.id } });
        }}
      >
        Eliminar
      </SwipeAction>
    </TrailingActions>
  );

  return (
    <SwipeableList>
      <SwipeableListItem maxSwipe={30} leadingActions={leadingActions()} trailingActions={trailingActions()}>
        <div className="bg-white shadow-lg p-10 w-full border-gray-200 border-b flex gap-5 items-center">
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
      </SwipeableListItem>
    </SwipeableList>
  );
};

export default ExpenseItem;
