export interface Book {
    id: number;
    title: string;
    isbn: string;
    publicationYear: number;
    totalQuantity: number;
    availableQuantity: number;
    authorId: number;
    publisherId: number;
    createdAt: Date;
    updatedAt: Date;
    
}