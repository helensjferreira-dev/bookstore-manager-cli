import { rl } from "../utils/readline-util.js";

export async function showPublisherMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
==================================
      MENU  DE  EDITORAS
==================================

1 - Cadastrar Editora
2 - Listar Editoras
3 - Buscar Editora por ID
4 - Atualizar Editora
5 - Remover Editora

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
            console.log('Buscar');
            break;
        case '4':
            console.log('Atualizar');
            break;
        case '5':
            console.log('Remover');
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