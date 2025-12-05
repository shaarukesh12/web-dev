import fetch from "node-fetch";
import { URLSearchParams } from "url";
import { SocialAccount } from "../models/SocialAccount.js";
import { config } from "../config/socialConfig.js";

/*
   ===========================
   META (FACEBOOK + INSTAGRAM)
   ===========================
*/

// STEP 1: Redirect user to Facebook OAuth login
export function metaLogin(req, res) {
  const scope = [
    "pages_show_list",
    "pages_manage_posts",
    "pages_read_engagement",
    "instagram_basic",
    "instagram_content_publish"
  ].join(",");

  const loginUrl = `https://www.facebook.com/v17.0/dialog/oauth?client_id=${config.META_APP_ID}&redirect_uri=${encodeURIComponent(
    config.META_REDIRECT_URI
  )}&response_type=code&scope=${scope}`;

  res.redirect(loginUrl);
}

// STEP 2: Facebook callback → exchange code → save tokens
export async function metaCallback(req, res) {
  try {
    const code = req.query.code;
    if (!code) return res.status(400).send("Missing code");

    // Exchange code for short-lived token
    const tokenRes = await fetch(
      `https://graph.facebook.com/v17.0/oauth/access_token?client_id=${
        config.META_APP_ID
      }&client_secret=${
        config.META_APP_SECRET
      }&redirect_uri=${encodeURIComponent(config.META_REDIRECT_URI)}&code=${code}`
    );
    const tokenData = await tokenRes.json();

    const shortToken = tokenData.access_token;

    // Exchange for long-lived token
    const longRes = await fetch(
      `https://graph.facebook.com/v17.0/oauth/access_token?grant_type=fb_exchange_token&client_id=${config.META_APP_ID}&client_secret=${config.META_APP_SECRET}&fb_exchange_token=${shortToken}`
    );
    const longData = await longRes.json();

    const longToken = longData.access_token;

    // Get pages the user manages
    const pagesRes = await fetch(
      `https://graph.facebook.com/v17.0/me/accounts?access_token=${longToken}`
    );
    const pages = await pagesRes.json();
    const firstPage = pages.data && pages.data[0];

    const localUserId = req.user ? req.user.id : null;

    // Save Facebook token
    await SocialAccount.findOneAndUpdate(
      { localUserId, provider: "facebook" },
      {
        provider: "facebook",
        localUserId,
        providerUserId: firstPage ? firstPage.id : null,
        accessToken: firstPage ? firstPage.access_token : longToken,
        meta: pages
      },
      { upsert: true }
    );

    // TRY: find Instagram Business Account
    if (firstPage && firstPage.id) {
      const igRes = await fetch(
        `https://graph.facebook.com/v17.0/${firstPage.id}?fields=instagram_business_account&access_token=${firstPage.access_token}`
      );
      const igData = await igRes.json();

      if (igData.instagram_business_account) {
        await SocialAccount.findOneAndUpdate(
          { localUserId, provider: "instagram" },
          {
            provider: "instagram",
            localUserId,
            providerUserId: igData.instagram_business_account.id,
            accessToken: longToken
          },
          { upsert: true }
        );
      }
    }

    return res.redirect(config.FRONTEND_URL + "/settings?connected=meta");
  } catch (err) {
    console.error("Meta callback error:", err);
    res.status(500).json({ error: err.message });
  }
}

// Publish to Instagram
export async function publishInstagram(req, res) {
  try {
    const localUserId = req.user.id;
    const account = await SocialAccount.findOne({
      localUserId,
      provider: "instagram"
    });

    if (!account) return res.status(400).json({ error: "Instagram not connected" });

    const { imageUrl, caption } = req.body;

    // Create media container
    const mediaRes = await fetch(
      `https://graph.facebook.com/v17.0/${account.providerUserId}/media`,
      {
        method: "POST",
        body: new URLSearchParams({
          image_url: imageUrl,
          caption: caption || "",
          access_token: account.accessToken
        })
      }
    );

    const mediaData = await mediaRes.json();
    if (!mediaData.id)
      return res.status(500).json({ error: "Failed to create media", detail: mediaData });

    // Publish it
    const publishRes = await fetch(
      `https://graph.facebook.com/v17.0/${account.providerUserId}/media_publish`,
      {
        method: "POST",
        body: new URLSearchParams({
          creation_id: mediaData.id,
          access_token: account.accessToken
        })
      }
    );

    const publishData = await publishRes.json();
    res.json(publishData);
  } catch (err) {
    console.error("Instagram publish error:", err);
    res.status(500).json({ error: err.message });
  }
}

// Publish to Facebook Page
export async function postFacebookPage(req, res) {
  try {
    const localUserId = req.user.id;

    const account = await SocialAccount.findOne({
      localUserId,
      provider: "facebook"
    });

    const message = req.body.message;

    const postRes = await fetch(
      `https://graph.facebook.com/v17.0/${account.providerUserId}/feed`,
      {
        method: "POST",
        body: new URLSearchParams({
          message,
          access_token: account.accessToken
        })
      }
    );

    const postData = await postRes.json();
    res.json(postData);
  } catch (err) {
    console.error("Facebook post error:", err);
    res.status(500).json({ error: err.message });
  }
}

/*
   ============
   LINKEDIN API
   ============
*/

// STEP 1: Redirect to LinkedIn login
export function linkedinLogin(req, res) {
  const localUserId = req.user.id;
  const scope = "r_liteprofile r_emailaddress w_member_social";

  const url = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${
    config.LINKEDIN_CLIENT_ID
  }&redirect_uri=${encodeURIComponent(
    config.LINKEDIN_REDIRECT_URI
  )}&scope=${encodeURIComponent(scope)}&state=${localUserId}`;

  res.redirect(url);
}

// STEP 2: LinkedIn callback → exchange code → save token
export async function linkedinCallback(req, res) {
  try {
    const code = req.query.code;
    const state = req.query.state;

    const params = new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: config.LINKEDIN_REDIRECT_URI,
      client_id: config.LINKEDIN_CLIENT_ID,
      client_secret: config.LLINKEDIN_CLIENT_SECRET
    });

    const tokenRes = await fetch("https://www.linkedin.com/oauth/v2/accessToken", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params
    });

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    // Get user profile
    const profileRes = await fetch("https://api.linkedin.com/v2/me", {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    const profile = await profileRes.json();

    // Save LinkedIn account
    await SocialAccount.findOneAndUpdate(
      { localUserId: state, provider: "linkedin" },
      {
        provider: "linkedin",
        localUserId: state,
        providerUserId: profile.id,
        accessToken
      },
      { upsert: true }
    );

    return res.redirect(config.FRONTEND_URL + "/settings?connected=linkedin");
  } catch (err) {
    console.error("LinkedIn callback error:", err);
    res.status(500).json({ error: err.message });
  }
}

// Post to LinkedIn
export async function postLinkedIn(req, res) {
  try {
    const localUserId = req.user.id;

    const account = await SocialAccount.findOne({
      localUserId,
      provider: "linkedin"
    });

    const accessToken = account.accessToken;
    const author = `urn:li:person:${account.providerUserId}`;

    const body = {
      author,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: { text: req.body.text },
          shareMediaCategory: "NONE"
        }
      },
      visibility: {
        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
      }
    };

    const response = await fetch("https://api.linkedin.com/v2/ugcPosts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        "X-Restli-Protocol-Version": "2.0.0"
      },
      body: JSON.stringify(body)
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("LinkedIn post error:", err);
    res.status(500).json({ error: err.message });
  }
}
