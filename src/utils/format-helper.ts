export function formatDate(
    date: Date | string | null | undefined
): string {

    if (!date) {
        return '';
    }

    return new Date(date)
        .toLocaleDateString('pt-BR');
}

