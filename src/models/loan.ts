export enum LoanStatus {
  ACTIVE = "ACTIVE",
  RETURNED = "RETURNED",
}

export interface Loan {
  id: number;
  bookId: number;
  clientId: number;
  dueDate: Date;
  returnDate: Date | null;
  status: LoanStatus;
  createdAt: Date;
  updatedAt: Date;
}
