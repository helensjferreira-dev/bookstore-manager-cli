import { AuthorRepository } from "../repositories/author-repository.js";
import { BookRepository } from "../repositories/book-repository.js";
import { CategoryRepository } from "../repositories/category-repository.js";
import { ClientRepository } from "../repositories/client-repository.js";
import { LoanRepository } from "../repositories/loan-repository.js";
import { PublisherRepository } from "../repositories/publisher-repository.js";
import { ReportRepository } from "../repositories/report-repository.js";
import { AuthorService } from "../services/author-service.js";
import { BookService } from "../services/book-service.js";
import { CategoryService } from "../services/category-service.js";
import { ClientService } from "../services/client-service.js";
import { LoanService } from "../services/loan-service.js";
import { PublisherService } from "../services/publisher-service.js";
import { ReportService } from "../services/report-service.js";
import { AuthorController } from "../controllers/author-controller.js";
import { BookController } from "../controllers/book-controller.js";
import { CategoryController } from "../controllers/category-controller.js";
import { ClientController } from "../controllers/client-controller.js";
import { LoanController } from "../controllers/loan-controller.js";
import { PublisherController } from "../controllers/publisher-controller.js";
import { ReportController } from "../controllers/report-controller.js";

// Repositories
const authorRepository = new AuthorRepository();
const bookRepository = new BookRepository();
const categoryRepository = new CategoryRepository();
const clientRepository = new ClientRepository();
const loanRepository = new LoanRepository();
const publisherRepository = new PublisherRepository();
const reportRepository = new ReportRepository();

//Services
const authorService = new AuthorService(
    authorRepository,
    bookRepository
);
const bookService = new BookService(
    bookRepository,
    authorRepository,
    publisherRepository,
    loanRepository,
    categoryRepository
)
const categoryService = new CategoryService(
    categoryRepository, bookRepository
);
const clientService = new ClientService(
    clientRepository,
    loanRepository
);
const loanService = new LoanService(
    loanRepository,
    bookRepository,
    clientRepository
);
const publisherService = new PublisherService(
    publisherRepository,
    bookRepository
);
const reportService = new ReportService(
    reportRepository
);

// Controllers
export const authorController = new AuthorController(
    authorService
);
export const bookController = new BookController(
    bookService
);
export const categoryController = new CategoryController(
    categoryService
);
export const clientController = new ClientController(
    clientService
);
export const loanController = new LoanController(
    loanService
);
export const publisherController = new PublisherController(
    publisherService
);
export const reportController = new ReportController(
    reportService
);
