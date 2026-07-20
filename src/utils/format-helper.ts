export function formatDate(
    date: Date | string | null | undefined
): string {

    if (!date) {
        return '';
    }

    return new Date(date)
        .toLocaleDateString('pt-BR');
}

export function toTitleCase(
    text: string
): string {

    return text
        .trim()
        .toLowerCase()
        .split(' ')
        .filter(word => word.length > 0)
        .map(
            word =>
                word.charAt(0).toUpperCase() +
                word.slice(1)
        )
        .join(' ');
}