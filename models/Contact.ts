import mongoose, { Schema, type InferSchemaType } from 'mongoose'

const ContactSchema = new Schema(
  {
    nome: { type: String, required: true },
    email: { type: String, required: true },
    telefono: { type: String, default: null },
    messaggio: { type: String, required: true },
    userAgent: { type: String, default: null },
    ipHash: { type: String, default: null },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)

export type ContactDoc = InferSchemaType<typeof ContactSchema> & { _id: mongoose.Types.ObjectId }

export default (mongoose.models.Contact as mongoose.Model<ContactDoc>) ||
  mongoose.model<ContactDoc>('Contact', ContactSchema)
