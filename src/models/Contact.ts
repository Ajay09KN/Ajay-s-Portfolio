import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";
import { CONTACT_LIMITS } from "@/lib/validations";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: CONTACT_LIMITS.name.min,
      maxlength: CONTACT_LIMITS.name.max,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      maxlength: CONTACT_LIMITS.email.max,
      match: [EMAIL_RE, "Email is invalid"],
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      minlength: CONTACT_LIMITS.subject.min,
      maxlength: CONTACT_LIMITS.subject.max,
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      minlength: CONTACT_LIMITS.message.min,
      maxlength: CONTACT_LIMITS.message.max,
    },
    /** Salted SHA-256 of the sender IP — used only for rate limiting, never the raw IP. */
    ipHash: { type: String, select: false, index: true },
    userAgent: { type: String, select: false, maxlength: 200 },
  },
  {
    // `createdAt` only; messages are never edited.
    timestamps: { createdAt: true, updatedAt: false },
    versionKey: false,
    collection: "contact_messages",
  },
);

ContactSchema.index({ ipHash: 1, createdAt: -1 });

export type ContactDoc = InferSchemaType<typeof ContactSchema>;

export const Contact: Model<ContactDoc> =
  (models.Contact as Model<ContactDoc> | undefined) ?? model<ContactDoc>("Contact", ContactSchema);
