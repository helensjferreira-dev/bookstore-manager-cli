import { rl } from "../utils/readline-util.js";
import { reportController } from "../config/dependencies.js";
import { formatDate } from "../utils/format-helper.js";

export async function showReportMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
========================================
        MENU DE RELATÓRIOS
========================================

1 - Inventário da Biblioteca

2 - Livros Disponíveis
3 - Livros Atualmente Emprestados
4 - Livros Mais Emprestados

5 - Empréstimos Ativos
6 - Empréstimos em Atraso

7 - Livros por Autor
8 - Livros por Categoria
9 - Livros por Editora

10 - Clientes com Empréstimos Ativos

0 - Voltar ao Menu Principal

========================================
            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            try {

                const libraryInventory =
                await reportController.listLibraryInventory();

                if (libraryInventory.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum item encontrado no inventário.'
                    );
                    break;
                }

                console.log('\n📚 Inventário da Biblioteca:');
                const formattedLibraryInventory =
                    libraryInventory.map(item => ({
                        Título: item.title,
                        'Qtd. Total': item.totalQuantity,
                        Disponível: item.availableQuantity,
                        Emprestados: item.borrowedQuantity
                    }));

                console.table(formattedLibraryInventory);

            } catch(error) {
                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '2':
            try {

                const availableBooks = await reportController.listAvailableBooks();
                if (availableBooks.length === 0) {
                    console.log('\n⚠️ Nenhum livro cadastrado.');
                    break;
                }
                console.log('\n📚 Livros disponíveis para empréstimo:');
                const formattedAvailableBooks =
                    availableBooks.map(book => ({
                        Título: book.title,
                        Disponível: book.availableQuantity,
                        'Qtd. Total': book.totalQuantity
                    }));

                console.table(formattedAvailableBooks);

            } catch(error) {
                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;
            
        case '3':
            try {

                const borrowedBooks = await reportController.listCurrentBorrowedBooks();
                if (borrowedBooks.length === 0) {
                    console.log('\n⚠️ Nenhum livro cadastrado.');
                    break;
                }
                console.log('\n📚 Livros atualmente emprestados:');
                const formattedBorrowedBooks =
                    borrowedBooks.map(book => ({
                        Livro: book.bookTitle,
                        Cliente: book.clientName,
                        Vencimento: formatDate(book.dueDate)
                    }));

                console.table(formattedBorrowedBooks);

            } catch(error) {
                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '4':
            try {
                const mostBorrowedBooks = await reportController.listMostBorrowedBooks();
                if (mostBorrowedBooks.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum livro cadastrado.'
                    );
                    break;
                }
                console.log('\n📚 Livros mais emprestados:');
                const formattedMostBorrowedBooks =
                    mostBorrowedBooks.map(book => ({
                        Livro: book.bookTitle,
                        Empréstimos: Number(book.totalLoans)
                    }));

                console.table(formattedMostBorrowedBooks);

            } catch(error) {
                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

            
        case '5':

            try {
                const activeLoans = await reportController.listActiveLoans();
                if (activeLoans.length === 0) {
                    console.log('\n⚠️ Nenhum empréstimo ativo cadastrado.');
                    break;
                }
                console.log('\n📖 Empréstimos ativos:');
                const formattedActiveLoans =
                    activeLoans.map(loan => ({
                        ID: loan.loanId,
                        Livro: loan.bookTitle,
                        Cliente: loan.clientName,
                        Vencimento: formatDate(loan.dueDate),
                        Status:
                            loan.status === 'ACTIVE'
                                ? 'Ativo'
                                : 'Devolvido'
                    }));

                console.table(formattedActiveLoans);

            } catch(error) {
                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;
            
        case '6':

            try {
                    const overdueLoans = await reportController.listOverdueLoans();
                    if (overdueLoans.length === 0) {
                        console.log('\n⚠️ Nenhum empréstimo em atraso cadastrado.');
                    break;
                    } 
                    console.log('\n⏰ Empréstimos em atraso:');
                    const formattedOverdueLoans =
                        overdueLoans.map(loan => ({
                            ID: loan.loanId,
                            Cliente: loan.clientName,
                            Livro: loan.bookTitle,
                            Vencimento: formatDate(loan.dueDate)
                        }));

                    console.table(formattedOverdueLoans);

                } catch(error) {
                    if (error instanceof Error) {
                        console.error(
                            `\n❌ ${error.message}`);
                    }
                }
                break;

        case '7':

            try {
                    const booksByAuthor = await reportController.listBooksByAuthor();
                    if (booksByAuthor.length === 0) {
                    console.log('\n⚠️ Nenhum livro cadastrado.');
                    break;
                }

                    console.log('\n📚 Livros por Autor:');
                    const formattedBooksByAuthor =
                        booksByAuthor.map(item => ({
                            Autor: item.authorName,
                            Livro: item.bookTitle
                        }));

                    console.table(formattedBooksByAuthor);

                } catch(error) {
                    if (error instanceof Error) {
                        console.error(
                            `\n❌ ${error.message}`);
                    }
                }
                break;

        case '8':

            try {
                    const booksByCategory = await reportController.listBooksByCategory();
                    if (booksByCategory.length === 0) {
                    console.log('\n⚠️ Nenhuma categoria associada a livros.');
                    break;
                }
                    console.log('\n📚 Livros por Categoria:');
                    const formattedBooksByCategory =
                        booksByCategory.map(item => ({
                            Categoria: item.categoryName,
                            Livro: item.bookTitle
                        }));

                    console.table(formattedBooksByCategory);

                } catch(error) {
                    if (error instanceof Error) {
                        console.error(
                            `\n❌ ${error.message}`);
                    }
                }
                break;

        case '9':

            try {
                    const booksByPublisher = await reportController.listBooksByPublisher();
                    if (booksByPublisher.length === 0) {
                    console.log('\n⚠️ Nenhuma editora associada a livros.');
                    break;
                }
                    console.log('\n📚 Livros por Editora:');
                    const formattedBooksByPublisher =
                        booksByPublisher.map(item => ({
                            Editora: item.publisherName,
                            Livro: item.bookTitle
                        }));

                    console.table(formattedBooksByPublisher);

                } catch(error) {
                    if (error instanceof Error) {
                        console.error(
                            `\n❌ ${error.message}`);
                    }
                }
                break;

        case '10':

            try {
                    const clientsWithActiveLoans = await reportController.listClientsWithActiveLoans();
                    if (clientsWithActiveLoans.length === 0) {
                    console.log('\n⚠️ Nenhum cliente possui empréstimos ativos.');
                    break;
                }
                    console.log('\n👥 Clientes com empréstimos ativos:');
                    const formattedClientsWithActiveLoans =
                        clientsWithActiveLoans.map(client => ({
                            Cliente: client.clientName,
                            'Empréstimos Ativos':
                                Number(client.activeLoans)
                        }));

                    console.table(formattedClientsWithActiveLoans);

                } catch(error) {
                    if (error instanceof Error) {
                        console.error(
                            `\n❌ ${error.message}`);
                    }
                }
                break;

        case '0':
            return;

        default:
            console.log('\n⚠️ Opção inválida. Tente novamente.');
            
    }
    if (option !== '0') {
        await rl.question(
            '\nPressione ENTER para continuar...'
        )
    }
    }  
}