import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  metaLogin,
  metaCallback,
  publishInstagram,
  postFacebookPage,
  linkedinLogin,
  linkedinCallback,
  postLinkedIn
} from "../controllers/socialController.js";

export const router = Router();

// Facebook / Instagram OAuth
router.get("/meta/login", requireAuth, metaLogin);
router.get("/meta/callback", metaCallback);

// Instagram publish
router.post("/meta/instagram/publish", requireAuth, publishInstagram);

// Facebook Page post
router.post("/meta/facebook/post", requireAuth, postFacebookPage);

// LinkedIn OAuth
router.get("/linkedin/login", requireAuth, linkedinLogin);
router.get("/linkedin/callback", linkedinCallback);

// LinkedIn Post
router.post("/linkedin/post", requireAuth, postLinkedIn);

export default router;
