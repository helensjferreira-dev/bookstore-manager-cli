import { rl } from "../utils/readline-util.js";
import { reportController } from "../config/dependencies.js";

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
                console.table(libraryInventory);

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
                console.table(availableBooks);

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
                console.table(borrowedBooks);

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
                console.table(mostBorrowedBooks);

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
                console.table(activeLoans);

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
                    console.table(overdueLoans);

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
                    console.table(booksByAuthor);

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
                    console.table(booksByCategory);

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
                    console.table(booksByPublisher);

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
                    console.table(clientsWithActiveLoans);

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