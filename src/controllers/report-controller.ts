import { ReportService } from "../services/report-service.js"; 

export class ReportController {
    constructor (
        private readonly reportService: ReportService) {

        }
        public async listLibraryInventory(): Promise<any[]> {
                return await this.reportService.listLibraryInventory();
        }

        public async listAvailableBooks(): Promise<any[]> {
                return await this.reportService.listAvailableBooks();
        }

        public async listCurrentBorrowedBooks(): Promise<any[]> {
                return await this.reportService.listCurrentBorrowedBooks();
        }

        public async listMostBorrowedBooks(): Promise<any[]> {
                return await this.reportService.listMostBorrowedBooks();
        }

        public async listActiveLoans (): Promise<any[]> {
                return await this.reportService.listActiveLoans();
        }

        public async listBooksByAuthor(): Promise<any[]> {
                return await this.reportService.listBooksByAuthor();
        }

        public async listBooksByCategory(): Promise<any[]> {
                return await this.reportService.listBooksByCategory();
        }

        public async listBooksByPublisher(): Promise<any[]> {
                return await this.reportService.listBooksByPublisher();
        }

        public async listClientsWithActiveLoans(): Promise<any[]> {
                return await this.reportService.listClientsWithActiveLoans();
        }

        public async listOverdueLoans (): Promise<any[]> {
                return await this.reportService.listOverdueLoans();
        }
}