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

            const LOAN_DAYS = 7;
            if (loan.bookId <= 0) {
                    throw new Error('ID do livro inválido.');
                }
            const book = await this.bookRepository.findBookById(loan.bookId);
            if (!book) {
                throw new Error('Livro não encontrado.');
            }
            if (book.availableQuantity <= 0) {
                throw new Error('Livro indisponível para empréstimo.');
            }
            if (loan.clientId <= 0) {
                    throw new Error('ID do cliente inválido.');
                }
            const client = await this.clientRepository.findClientById(loan.clientId);
                if (!client) {
                    throw new Error('Cliente não encontrado.');
                }
            const activeLoans = await this.loanRepository.findActiveLoansByClientId(loan.clientId);


            const hasSameBookLoan = activeLoans.some(
                activeLoan =>
                    activeLoan.bookId === loan.bookId
            );

            if (hasSameBookLoan) {
                throw new Error(
                    'O cliente já possui um empréstimo ativo deste livro.'
                );
            }
            if (activeLoans.length >= 3) {
                throw new Error('O cliente já possui o número máximo de 3 empréstimos ativos.');
            }

            const hasOverdueLoan = activeLoans.some(

                activeLoan => 
                    activeLoan.dueDate < new Date()
            );
            if (hasOverdueLoan) {
                throw new Error('O cliente possui empréstimos em atraso.');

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
    }

    public async listLoans (): Promise<Loan[]> {

            return await this.loanRepository.listLoans();

    }

    public async findLoanById (id: number): Promise<Loan | null> {

                if (id <= 0) {
                    throw new Error('ID do empréstimo inválido.');
                }
                return await this.loanRepository.findLoanById(id);
    }

    public async findLoanByClientId (clientId: number): Promise<Loan[]> {

                if (clientId <= 0) {
                    throw new Error('ID do cliente inválido.');
                }
                return await this.loanRepository.findLoanByClientId(clientId);
                
    }

    public async findActiveLoansByClientId (clientId: number): Promise<Loan[]> {

                if (clientId <= 0) {
                    throw new Error('ID do cliente inválido.');
                }

                return await this.loanRepository.findActiveLoansByClientId(clientId);
    }

    public async findActiveLoansByBookId (bookId: number): Promise<Loan[]> {

                if (bookId <= 0) {
                    throw new Error('ID do livro inválido.');
                }

                return await this.loanRepository.findActiveLoansByBookId(bookId);

    }

    public async returnLoan (loanId: number): Promise<void> {

            if (loanId <= 0) {
    throw new Error('ID do empréstimo inválido.');
}
            const loan = await this.loanRepository.findLoanById(loanId);
            if (!loan) {
                throw new Error('Empréstimo não encontrado.');
            }
            if (loan.status === LoanStatus.RETURNED) {
                throw new Error('Este empréstimo já foi devolvido.');
            }
            const returnDate = new Date();

            await this.loanRepository.returnLoan(loanId, returnDate);

            // Increasing available quantity
            await this.bookRepository.increaseAvailableQuantity(loan.bookId);

    }
}