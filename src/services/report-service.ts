// Repository and model imports
import { ReportRepository } from '../repositories/report-repository.js'; 

export class ReportService {
    constructor (
        private readonly reportRepository: ReportRepository
    ) {

        }

    public async listLibraryInventory(): Promise<any[]> {

            return await this.reportRepository
                .listLibraryInventory();
    }

    public async listAvailableBooks(): Promise<any[]> {

            return await this.reportRepository
                .listAvailableBooks();
    }

    public async listCurrentBorrowedBooks(): Promise<any[]> {

        return await this.reportRepository
            .listCurrentBorrowedBooks();

}

    public async listMostBorrowedBooks(): Promise<any[]> {

            return await this.reportRepository
                .listMostBorrowedBooks();
    }

    public async listActiveLoans(): Promise<any[]> {

            return await this.reportRepository
                .listActiveLoans();
    }

    public async listBooksByAuthor(): Promise<any[]> {

        return await this.reportRepository
            .listBooksByAuthor();

}

    public async listBooksByCategory(): Promise<any[]> {

            return await this.reportRepository
                .listBooksByCategory();

    }

    public async listBooksByPublisher(): Promise<any[]> {

            return await this.reportRepository
                .listBooksByPublisher();

    }

    public async listClientsWithActiveLoans(): Promise<any[]> {

            return await this.reportRepository
                .listClientsWithActiveLoans();

    }

    public async listOverdueLoans(): Promise<any[]> {

            return await this.reportRepository
                .listOverdueLoans();

    }

}
