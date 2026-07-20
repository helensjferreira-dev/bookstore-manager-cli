import { clientController, loanController, reportController } from "../config/dependencies.js";
import type { Loan } from "../models/loan.js";
import { rl } from "../utils/readline-util.js";
import { askInput, askPositiveInteger, OperationCancelledError } from "../utils/input-helper.js";
import { formatDate } from "../utils/format-helper.js";

export async function showLoanMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
========================================
         MENU DE EMPRÉSTIMOS
========================================

1 - Cadastrar Empréstimo
2 - Listar Empréstimos
3 - Buscar Empréstimo por ID
4 - Buscar Empréstimo por Cliente
5 - Buscar Empréstimos Ativos por Cliente
6 - Devolver Empréstimo

0 - Voltar ao Menu Principal

========================================

            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            try {

                const books = await reportController.listAvailableBooks();
                if (books.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum livro cadastrado.'
                    );
                    break;
                }
                console.log('\n📚 Livros disponíveis:');
                const formattedBooks = books.map(
                    (book) => ({
                        ID: book.id,
                        Título: book.title,
                        ISBN: book.isbn,
                        Ano: book.publicationYear,
                        'ID Autor': book.authorId,
                        'ID Editora': book.publisherId
                    })
                );

                console.table(formattedBooks);
                const bookId = await askPositiveInteger(
                    'Informe o ID do livro: '
                );

                const clients = await clientController.listClients();
                if (clients.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum cliente cadastrado.'
                    );
                    break;
                }
                console.log('\n👥 Clientes disponíveis:');
                const formattedClients = clients.map(
                    (client) => ({
                        ID: client.id,
                        Nome: client.name
                    })
                );

                console.table(formattedClients);

                const clientId = await askPositiveInteger(
                    'Informe o ID do cliente: '
                );
                
                await loanController.createLoan({
                    bookId, clientId
                } as Loan);
                console.log('\n✅ Empréstimo realizado com sucesso.');
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '2':
            try {

                const loans = await loanController.listLoans();
                if (loans.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum empréstimo cadastrado.'
                    );
                    break;
                }
                const formattedLoans = loans.map(
                    (loan) => ({
                        ID: loan.id,
                        'ID Livro': loan.bookId,
                        Vencimento: formatDate(loan.dueDate),
                        Status:
                            loan.status === 'ACTIVE'
                                ? 'Ativo'
                                : 'Devolvido'
                    })
                );

                console.table(formattedLoans);

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;
            
        case '3':
            try {

                const id = await askPositiveInteger(
                        'Informe o ID do empréstimo: '
                );

                const loan = await loanController.findLoanById(id);
                if (!loan) {
                    console.log(
                        '\n⚠️ Empréstimo não encontrado.');
                        break;
                }
                console.log(`
========================================
         DADOS DO EMPRÉSTIMO
========================================

ID: ${loan.id}
ID do Livro: ${loan.bookId}
ID do Cliente: ${loan.clientId}
Data para devolução: ${loan.dueDate}
Devolvido em: ${loan.returnDate}
Situação: ${loan.status}

========================================
`);
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '4':
            try {
                const clients = await clientController.listClients();
                if (clients.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum cliente cadastrado.');
                        break;
                }
                console.log('\n👥 Clientes disponíveis:');
                const formattedClients = clients.map(
                    (client) => ({
                        ID: client.id,
                        Nome: client.name
                    })
                );

                console.table(formattedClients);

                const clientId = await askPositiveInteger(
                        'Informe o ID do cliente: '
                );

                const loans = await loanController.findLoanByClientId(clientId);
                if (loans.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum empréstimo encontrado.');
                        break;
                }
                const formattedLoans = loans.map(
                    (loan) => ({
                        ID: loan.id,
                        'ID Livro': loan.bookId,
                        Vencimento: formatDate(loan.dueDate),
                        Status:
                            loan.status === 'ACTIVE'
                                ? 'Ativo'
                                : 'Devolvido'
                    })
                );

                console.table(formattedLoans);
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

            
        case '5':
            try {
                const clients = await clientController.listClients();
                if (clients.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum cliente cadastrado.');
                        break;
                }
                console.log('\n👥 Clientes disponíveis:');
                const formattedClients = clients.map(
                    (client) => ({
                        ID: client.id,
                        Nome: client.name,
                        CPF: client.cpf,
                        Email: client.email,
                        Telefone: client.phone,
                        Nascimento: formatDate(client.birthDate)
                    })
                );

                console.table(formattedClients);

                const clientId = await askPositiveInteger(
                        'Informe o ID do cliente: '
                );

                const loans = await loanController.findActiveLoansByClientId(clientId);
                if (loans.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum empréstimo encontrado.');
                        break;
                }
                const formattedLoans = loans.map(
                    (loan) => ({
                        ID: loan.id,
                        'ID Livro': loan.bookId,
                        Vencimento: formatDate(loan.dueDate),
                        Status:
                            loan.status === 'ACTIVE'
                                ? 'Ativo'
                                : 'Devolvido'
                    })
                );

                console.table(formattedLoans);
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

            
        case '6':
            try {

                const cpf = 
                    await askInput(
                        'Informe o CPF do cliente: '
                    );
                const client = await clientController.findClientByCpf(cpf);
                if (!client) {
                    console.log(
                        '\n⚠️ Cliente não encontrado.');
                        break;
                }
                const clientId = client.id;
                const clientLoans = await loanController.findActiveLoansByClientId(clientId);
                if (!clientLoans.length) {
                    console.log(
                        '\n⚠️ Não foram encontrados empréstimos ativos.');
                        break;
                }
                
                const formattedLoans = clientLoans.map(
                    (loan) => ({
                        ID: loan.id,
                        'ID Livro': loan.bookId,
                        Vencimento: formatDate(loan.dueDate),
                        Status:
                            loan.status === 'ACTIVE'
                                ? 'Ativo'
                                : 'Devolvido'
                    })
                );

                console.table(formattedLoans);
                const loanId = await askPositiveInteger(
                        'Informe o ID do empréstimo: '
                );
                await loanController.returnLoan(loanId);
                console.log(
                    '\n✅ Empréstimo devolvido com sucesso.'
                );

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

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