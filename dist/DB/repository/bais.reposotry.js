import mongoose, {} from "mongoose";
export default class BaseRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    createDocument(data) {
        return this.model.create(data);
    }
    findOneDocument(filters, select = {}) {
        return this.model.findOne(filters).select(select).exec();
    }
    findDocumentById(id) {
        return this.model.findById(id).exec();
    }
    findDocuments(filters, options = {}) {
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
//# sourceMappingURL=bais.reposotry.js.map