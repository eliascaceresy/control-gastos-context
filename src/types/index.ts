export type ExpenseType = {
  id: string;
  expenseName: string;
  expenseAmount: number;
  expenseDate: Value;
  expenseCategory: string;
};

export type ExpenseDraft = Omit<ExpenseType, "id">;

type ValuePiece = Date | null;
export type Value = ValuePiece | [ValuePiece, ValuePiece];

export type CategoryType = {
  id: string;
  name: string;
  icon: string;
};
