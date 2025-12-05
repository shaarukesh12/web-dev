import mongoose from "mongoose";

const socialAccountSchema = new mongoose.Schema(
  {
    localUserId: { type: String, index: true },
    provider: { type: String, required: true }, // facebook | instagram | linkedin
    providerUserId: { type: String },
    accessToken: { type: String },
    refreshToken: { type: String },
    expiresAt: { type: Date },
    meta: { type: Object }
  },
  { timestamps: true }
);

export const SocialAccount = mongoose.model("SocialAccount", socialAccountSchema);
