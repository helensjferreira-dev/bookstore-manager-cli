import { LoanService } from '../services/loan-service.js'; 
import type { Loan } from '../models/loan.js'; 

export class LoanController {
    constructor (
        private readonly loanService: LoanService) {

        }
        public async createLoan (loan: Loan): Promise<void> {
            try {
                await this.loanService.createLoan(loan);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error creating loan:', error);
                    throw error;
                }
                throw new Error('Unknown error while creating loan.');
            }
        }
        public async listLoans (): Promise<Loan[]> {
            try {
                return await this.loanService.listLoans();


            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing loans:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing loans.');
            }
        }

        public async findLoanById (id: number): Promise<Loan | null> {
            try {
                return await this.loanService.findLoanById(id);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error finding loan by id:', error);
                    throw error;
                }
                throw new Error('Unknown error while finding loan.');
            }
        }
        public async findLoanByClientId (clientId: number): Promise<Loan[]> {
            try {
                return await this.loanService.findLoanByClientId(clientId);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error finding loan by client id:', error);
                    throw error;
                }
                throw new Error('Unknown error while finding loan.');
            }
        }
        public async findActiveLoansByClientId (clientId: number): Promise<Loan[]> {
            try {
                return await this.loanService.findActiveLoansByClientId(clientId);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error finding active loans by client id:', error);
                    throw error;
                }
                throw new Error('Unknown error while finding active loans.');
            }
        }
        public async findActiveLoansByBookId (bookId: number): Promise<Loan[]> {
            try {
                return await this.loanService.findActiveLoansByBookId(bookId);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error finding active loans by book id:', error);
                    throw error;
                }
                throw new Error('Unknown error while finding active loans.');
            }
        }

        public async returnLoan (loanId: number): Promise<void> {
            try {
                await this.loanService.returnLoan(loanId);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error returning loan:', error);
                    throw error;
                }
                throw new Error('Unknown error while returning loan.');
            }

        }
}