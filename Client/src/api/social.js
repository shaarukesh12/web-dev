import { apiPost } from "./client";

export function metaLogin() {
  window.location.href = "/api/social/meta/login";
}

export function linkedinLogin() {
  window.location.href = "/api/social/linkedin/login";
}

export const publishInstagram = (imageUrl, caption) =>
  apiPost("/api/social/meta/instagram/publish", { imageUrl, caption });

export const postFacebookPage = (message) =>
  apiPost("/api/social/meta/facebook/post", { message });

export const postLinkedIn = (text) =>
  apiPost("/api/social/linkedin/post", { text });
