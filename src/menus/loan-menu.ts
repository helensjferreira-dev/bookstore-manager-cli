import { clientController, loanController, reportController } from "../config/dependencies.js";
import type { Loan } from "../models/loan.js";
import { rl } from "../utils/readline-util.js";
import { askInput, OperationCancelledError } from "../utils/input-helper.js";

export async function showLoanMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
==================================
      MENU  DE  EMPRÉSTIMOS
==================================

1 - Cadastrar Empréstimo
2 - Listar Empréstimos
3 - Buscar Empréstimo por ID
4 - Buscar Empréstimo por Cliente
5 - Buscar Empréstimos Ativos por Cliente
6 - Devolver Empréstimo

0 - Voltar ao Menu Principal

            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            try {

                const books = await reportController.listAvailableBooks();
                console.log('Livros disponíveis');
                console.table(books);
                const bookId = Number(await askInput(
                    'Informe o ID do livro: '
                ));

                const clients = await clientController.listClients();
                console.log('Clientes cadastrados');
                console.table(clients);

                const clientId = Number(await askInput(
                    'Informe o ID do cliente: '
                ));
                
                await loanController.createLoan({
                    bookId, clientId
                } as Loan);
                console.log('\nEmpréstimo realizado com sucesso.')
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

        case '2':
            try {

                const loans = await loanController.listLoans();
                console.table(loans);

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;
            
        case '3':
            try {

                const id = Number(
                    await askInput(
                        'Informe o ID do Empréstimo: '
                    )
                );

                const loan = await loanController.findLoanById(id);
                if (!loan) {
                    console.log(
                        '\nEmpréstimo não encontrado.');
                        break;
                }
                console.log(`
ID: ${loan.id}
ID do Livro: ${loan.bookId}
ID do Cliente: ${loan.clientId}
Data para devolução: ${loan.dueDate}
Devolvido em: ${loan.returnDate}
Situação: ${loan.status}
`)
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

        case '4':
            try {
                const clients = await clientController.listClients();
                console.log('Clientes cadastrados');
                console.table(clients);

                const clientId = Number(
                    await askInput(
                        'Informe o ID do cliente: '
                    )
                );

                const loans = await loanController.findLoanByClientId(clientId);
                if (loans.length === 0) {
                    console.log(
                        '\nEmpréstimos não encontrados.');
                        break;
                }
                console.table(loans)
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

            
        case '5':
            try {
                const clients = await clientController.listClients();
                console.log('Clientes cadastrados');
                console.table(clients);

                const clientId = Number(
                    await askInput(
                        'Informe o ID do cliente: '
                    )
                );

                const loans = await loanController.findActiveLoansByClientId(clientId);
                if (loans.length === 0) {
                    console.log(
                        '\nEmpréstimos não encontrados.');
                        break;
                }
                console.table(loans);
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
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
                        '\nCliente não encontrado.');
                        break;
                }
                const clientId = client.id;
                const clientLoans = await loanController.findActiveLoansByClientId(clientId);
                if (!clientLoans.length) {
                    console.log(
                        '\nNão foram encontrados empréstimos ativos.');
                        break;
                }
                
                console.table(clientLoans);
                const loanId = Number(
                    await askInput(
                        'Informe o ID do empréstimo: '
                    )
                );
                await loanController.returnLoan(loanId);
                console.log(
                    '\nEmpréstimo devolvido com sucesso.'
                );

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

        case '0':
            return;

        default:
            console.log('Opção inválida.');
            
    }
    if (option !== '0') {
        await rl.question(
            '\nPressione ENTER para continuar...'
        )
    }
    }  
}