import { createContext, useMemo, useReducer, type Dispatch, type ReactNode } from "react";
import { budgetReducer, initialState, type BudgetActions, type BudgetState } from "../reducers/budgetReducer";

type BudgetContextType = {
  state: BudgetState;
  dispatch: Dispatch<BudgetActions>;
  availableBudget: number;
  spentBudget: number;
};

type BudgetProviderProps = {
  children: ReactNode;
};

export const BudgetContext = createContext<BudgetContextType>({
  state: initialState,
  dispatch: () => null,
  availableBudget: 0,
  spentBudget: 0,
});

export const BudgetProvider = ({ children }: BudgetProviderProps) => {
  const [state, dispatch] = useReducer(
    budgetReducer as (state: BudgetState, action: BudgetActions) => BudgetState,
    initialState,
  );

  const spentBudget = useMemo(() => {
    return state.expenses.reduce((total, expense) => total + expense.expenseAmount, 0);
  }, [state.expenses]);

  const availableBudget = useMemo(() => {
    return state.budget - spentBudget;
  }, [state.budget, spentBudget]);

  return (
    <BudgetContext.Provider value={{ state, dispatch, availableBudget, spentBudget }}>
      {children}
    </BudgetContext.Provider>
  );
};
