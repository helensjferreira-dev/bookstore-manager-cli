import { rl } from "../utils/readline-util.js";

export async function showReportMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
==================================
      MENU  DE  RELATÓRIOS
==================================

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

            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            console.log('Inventário da Biblioteca');
            break;
        case '2':
            console.log('Livros Disponíveis');
            break;
        case '3':
            console.log('Livros Atualmente Emprestados');
            break;
        case '4':
            console.log('Livros Mais Emprestados');
            break;
        case '5':
            console.log('Empréstimos Ativos');
            break;
        case '6':
            console.log('Empréstimos em Atraso');
            break;
        case '7':
            console.log('Livros por Autor');
            break;
        case '8':
            console.log('Livros por Categoria');
            break;
        case '9':
            console.log('Livros por Editora');
            break;
        case '10':
            console.log('Clientes com Empréstimos Ativos');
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