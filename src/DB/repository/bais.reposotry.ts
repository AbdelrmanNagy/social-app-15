import mongoose, { type Model, type QueryFilter, type Schema } from "mongoose";

type FilterQuery<T> = QueryFilter<T>;
type QueryOptions = { limit?: number; skip?: number; [key: string]: unknown };

export default abstract class BaseRepository<T> {
    constructor(protected model: Model<T>) {}

    createDocument(data: T): Promise<T> {
        return this.model.create(data);
    }

    findOneDocument(filters: FilterQuery<T>, select: any = {}): Promise<T | null> {
        return this.model.findOne(filters).select(select).exec();
    }

    findDocumentById(id: Schema.Types.ObjectId): Promise<T | null> {
        return this.model.findById(id).exec();
    }

    findDocuments(filters: FilterQuery<T>, options: QueryOptions = {}): Promise<T[]> {
        const { limit, skip, ...otherOption } = options;
        const query = this.model.find(filters, otherOption);

        if (typeof skip === "number") {
            query.skip(skip);
        }

        if (typeof limit === "number") {
            query.limit(limit);
        }

        return query.exec();
    }
}
