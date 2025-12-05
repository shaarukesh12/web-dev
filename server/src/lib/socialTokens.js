import { SocialAccount } from "../models/SocialAccount.js";

export async function saveToken(data) {
  return SocialAccount.findOneAndUpdate(
    { localUserId: data.localUserId, provider: data.provider },
    data,
    { upsert: true, new: true }
  );
}

export async function getToken(localUserId, provider) {
  return SocialAccount.findOne({ localUserId, provider });
}
