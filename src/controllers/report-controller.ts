import { ReportService } from "../services/report-service.js"; 

export class ReportController {
    constructor (
        private readonly reportService: ReportService) {

        }
        public async listLibraryInventory(): Promise<any[]> {
            try {
                return await this.reportService.listLibraryInventory();

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing library inventory:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing inventory.');
            }
        }
        public async listAvailableBooks(): Promise<any[]> {
            try {
                return await this.reportService.listAvailableBooks();


            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing available books:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing available books.');
            }
        }

        public async listCurrentBorrowedBooks(): Promise<any[]> {
            try {
                return await this.reportService.listCurrentBorrowedBooks();

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing active borrowed books:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing active borrowed books.');
            }
        }
        public async listMostBorrowedBooks(): Promise<any[]> {
            try {
                return await this.reportService.listMostBorrowedBooks();

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing most borrowed books:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing most borrowed books.');
            }

        }
        public async listActiveLoans (): Promise<any[]> {
            try {
                return await this.reportService.listActiveLoans();
                

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing active loans:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing active loans.');
            }

        }
        public async listBooksByAuthor(): Promise<any[]> {
            try {
                return await this.reportService.listBooksByAuthor();
                

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing books by author:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing books by author.');
            }

        }

        public async listBooksByCategory(): Promise<any[]> {
            try {
                return await this.reportService.listBooksByCategory();
                

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing books by category:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing books by category.');
            }

        }

        public async listBooksByPublisher(): Promise<any[]> {
            try {
                return await this.reportService.listBooksByPublisher();
                

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing books by publisher:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing books by publisher.');
            }

        }

        public async listClientsWithActiveLoans(): Promise<any[]> {
            try {
                return await this.reportService.listClientsWithActiveLoans();
                

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing clients with active loans:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing clients with active loans.');
            }

        }

        public async listOverdueLoans (): Promise<any[]> {
            try {
                return await this.reportService.listOverdueLoans();
                

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing overdue loans:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing overdue loans.');
            }

        }
    
}