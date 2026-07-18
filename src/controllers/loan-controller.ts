import { LoanService } from '../services/loan-service.js'; 
import type { Loan } from '../models/loan.js'; 

export class LoanController {
    constructor (
        private readonly loanService: LoanService) {

        }
        public async createLoan (loan: Loan): Promise<void> {

                await this.loanService.createLoan(loan);

        }

        public async listLoans (): Promise<Loan[]> {

                return await this.loanService.listLoans();
        }

        public async findLoanById (id: number): Promise<Loan | null> {

                return await this.loanService.findLoanById(id);
        }

        public async findLoanByClientId (clientId: number): Promise<Loan[]> {

                return await this.loanService.findLoanByClientId(clientId);

        }

        public async findActiveLoansByClientId (clientId: number): Promise<Loan[]> {

                return await this.loanService.findActiveLoansByClientId(clientId);

        }

        public async findActiveLoansByBookId (bookId: number): Promise<Loan[]> {

                return await this.loanService.findActiveLoansByBookId(bookId);

        }

        public async returnLoan (loanId: number): Promise<void> {

                await this.loanService.returnLoan(loanId);

        }
}