import { LoanRepository } from '../repositories/loan-repository.js'; 
import { BookRepository } from '../repositories/book-repository.js';
import { ClientRepository } from '../repositories/client-repository.js';
import { LoanStatus, type Loan } from '../models/loan.js';  

export class LoanService {
    constructor (private readonly loanRepository: LoanRepository,
        private readonly bookRepository: BookRepository,
        private readonly clientRepository: ClientRepository
    ) {
    }

    public async createLoan (loan: Loan): Promise<void> {
        try {
            const LOAN_DAYS = 7;
            if (loan.bookId <= 0) {
                    throw new Error('Invalid book id.');
                }
            const book = await this.bookRepository.findBookById(loan.bookId);
            if (!book) {
                throw new Error('Book not found.');
            }
            if (book.availableQuantity <= 0) {
                throw new Error('Book is not available for loan.');
            }
            if (loan.clientId <= 0) {
                    throw new Error('Invalid client id.');
                }
            const client = await this.clientRepository.findClientById(loan.clientId);
                if (!client) {
                    throw new Error('Client not found.');
                }
            const activeLoans = await this.loanRepository.findActiveLoansByClientId(loan.clientId);
            if (activeLoans.length >= 3) {
                throw new Error('Client has reached the maximum number of active loans.');
            }
            const hasOverdueLoan = activeLoans.some(

                activeLoan => 
                    activeLoan.dueDate < new Date()
            );
            if (hasOverdueLoan) {
                throw new Error('Client has overdue loans.');

            }
            loan.status = LoanStatus.ACTIVE;
            loan.returnDate = null;
            const calculatedDueDate = new Date();
            calculatedDueDate.setDate(
            calculatedDueDate.getDate() + LOAN_DAYS
            );
            loan.dueDate = calculatedDueDate;

            await this.loanRepository.createLoan(loan);

            // Decreasing available quantity
            await this.bookRepository.decreaseAvailableQuantity(loan.bookId);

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
            return await this.loanRepository.listLoans();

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
                if (id <= 0) {
                    throw new Error('Invalid loan id.');
                }
                return await this.loanRepository.findLoanById(id);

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
                if (clientId <= 0) {
                    throw new Error('Invalid client id.');
                }
                return await this.loanRepository.findLoanByClientId(clientId);
                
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
                if (clientId <= 0) {
                    throw new Error('Invalid client id.');
                }

                return await this.loanRepository.findActiveLoansByClientId(clientId);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error finding loans by client id:', error);
                throw error;
            }
            throw new Error('Unknown error while finding loans.');
        }
    }
    public async findActiveLoansByBookId (bookId: number): Promise<Loan[]> {
        try {
                if (bookId <= 0) {
                    throw new Error('Invalid book id.');
                }

                return await this.loanRepository.findActiveLoansByBookId(bookId);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error finding loans by book id:', error);
                throw error;
            }
            throw new Error('Unknown error while finding loans.');
        }
    }

    public async returnLoan (loanId: number): Promise<void> {
        try {
            if (loanId <= 0) {
    throw new Error('Invalid loan id.');
}
            const loan = await this.loanRepository.findLoanById(loanId);
            if (!loan) {
                throw new Error('Loan not found.');
            }
            if (loan.status === LoanStatus.RETURNED) {
                throw new Error('Loan already returned.');
            }
            const returnDate = new Date();

            await this.loanRepository.returnLoan(loanId, returnDate);

            // Increasing available quantity
            await this.bookRepository.increaseAvailableQuantity(loan.bookId);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error returning loan:', error);
                throw error;
            }
            throw new Error('Unknown error while returning loan.');
        }
    }
}