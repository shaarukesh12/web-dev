export default function SocialConnectButtons() {
  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <button onClick={() => window.location.href = "/api/social/meta/login"}>
        Connect Facebook / Instagram
      </button>

      <button onClick={() => window.location.href = "/api/social/linkedin/login"}>
        Connect LinkedIn
      </button>
    </div>
  );
}
