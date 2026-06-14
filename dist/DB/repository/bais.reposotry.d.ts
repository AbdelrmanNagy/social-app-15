import { type Model, type QueryFilter, type Schema } from "mongoose";
type FilterQuery<T> = QueryFilter<T>;
type QueryOptions = {
    limit?: number;
    skip?: number;
    [key: string]: unknown;
};
export default abstract class BaseRepository<T> {
    protected model: Model<T>;
    constructor(model: Model<T>);
    createDocument(data: T): Promise<T>;
    findOneDocument(filters: FilterQuery<T>, select?: any): Promise<T | null>;
    findDocumentById(id: Schema.Types.ObjectId): Promise<T | null>;
    findDocuments(filters: FilterQuery<T>, options?: QueryOptions): Promise<T[]>;
}
export {};
//# sourceMappingURL=bais.reposotry.d.ts.map