import { rl } from '../utils/readline-util.js';
import { showAuthorMenu } from './author-menu.js';
import { showBookMenu } from './book-menu.js';
import { showCategoryMenu } from './category-menu.js';
import { showClientMenu } from './client-menu.js';
import { showLoanMenu } from './loan-menu.js';
import { showPublisherMenu } from './publisher-menu.js';
import { showReportMenu } from './report-menu.js';

export async function showMainMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
========================================
   📚 BOOKSTORE MANAGER CLI 📚
========================================

1 - Autores
2 - Editoras
3 - Categorias
4 - Livros
5 - Clientes
6 - Empréstimos
7 - Relatórios

0 - Encerrar Aplicação

========================================
            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            await showAuthorMenu();
            break;
        case '2':
            await showPublisherMenu();
            break;
        case '3':
            await showCategoryMenu();
            break;
        case '4':
            await showBookMenu();
            break;
        case '5':
            await showClientMenu();
            break;
        case '6':
            await showLoanMenu();
            break;
        case '7':
            await showReportMenu();
            break;
case '0':
    console.log(`
========================================
👋 Encerrando a aplicação...

📚 Obrigado por utilizar o
BookStore Manager CLI!

Até logo!
========================================
`);
    break;

        default:
            console.log('\n⚠️ Opção inválida. Tente novamente.');
            
    }
    if (option !== '0') {
        await rl.question(
            '\nPressione ENTER para continuar...'
        )

    }
    }
    rl.close();
}