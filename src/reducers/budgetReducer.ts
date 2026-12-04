import { v4 as uuidv4 } from "uuid";
import type { ExpenseDraft, ExpenseType } from "../types";

export type BudgetActions =
  | { type: "SET_BUDGET"; payload: { budget: number } }
  | { type: "SHOW_MODAL" }
  | { type: "HIDE_MODAL" }
  | { type: "ADD_EXPENSE"; payload: { expense: ExpenseDraft } }
  | { type: "DELETE_EXPENSE"; payload: { expenseId: ExpenseType["id"] } }
  | { type: "EDIT_EXPENSE"; payload: { expense: ExpenseType } }
  | { type: "UPDATE_EXPENSE"; payload: { expense: ExpenseType } }
  | { type: "RESET_APP" };

export type BudgetState = {
  budget: number;
  isModalOpen: boolean;
  expenses: ExpenseType[];
  expenseEditing: ExpenseType;
};

const initialBudget = (): number => {
  const storedBudget = localStorage.getItem("budget");
  return storedBudget ? Number(storedBudget) : 0;
};

const initialExpenses = (): ExpenseType[] => {
  const storedExpenses = localStorage.getItem("expenses");
  return storedExpenses ? JSON.parse(storedExpenses) : [];
};

export const initialState: BudgetState = {
  budget: initialBudget(),
  isModalOpen: false,
  expenses: initialExpenses(),
  expenseEditing: null as unknown as ExpenseType, // Initialize with a default value or handle it appropriately
};

export const budgetReducer = (state: BudgetState = initialState, action: BudgetActions) => {
  switch (action.type) {
    case "SET_BUDGET":
      return {
        ...state,
        budget: action.payload.budget,
      };
    case "SHOW_MODAL":
      return {
        ...state,
        isModalOpen: true,
      };
    case "HIDE_MODAL":
      return {
        ...state,
        isModalOpen: false,
      };
    case "ADD_EXPENSE":
      return {
        ...state,
        expenses: [...state.expenses, { ...action.payload.expense, id: uuidv4() }],
      };
    case "DELETE_EXPENSE":
      return {
        ...state,
        expenses: state.expenses.filter(expense => expense.id !== action.payload.expenseId),
      };
    case "EDIT_EXPENSE":
      return {
        ...state,
        expenseEditing: action.payload.expense,
        isModalOpen: true,
      };
    case "UPDATE_EXPENSE":
      return {
        ...state,
        expenses: state.expenses.map(expense =>
          expense.id === action.payload.expense.id ? action.payload.expense : expense,
        ),
        expenseEditing: null,
        isModalOpen: false,
      };
    case "RESET_APP":
      return {
        ...initialState,
        budget: 0,
        isModalOpen: false,
        expenses: [],
      };
    default:
      return state;
  }
};
