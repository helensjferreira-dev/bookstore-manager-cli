import { rl } from "../utils/readline-util.js";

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
            console.log('Cadastrar');
            break;
        case '2':
            console.log('Listar');
            break;
        case '3':
            console.log('Buscar empréstimo');
            break;
        case '4':
            console.log('Buscar empréstimos por Cliente');
            break;
        case '5':
            console.log('Buscar empréstimos ativos');
            break;
        case '6':
            console.log('Devolver');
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