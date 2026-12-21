"use client";

import {
  useState,
} from "react";

import {
  Link2,
  Share2,
  MessageCircle,
} from "lucide-react";

import styles from "../article.module.css";

export default function ArticleShare({
  title,
}: {
  title: string;
}) {
  const [message, setMessage] = useState("");

  function share(platform: "linkedin" | "whatsapp") {
    const url = encodeURIComponent(
      window.location.href.split("#")[0]
    );

    const text = encodeURIComponent(title);

    const destination =
      platform === "linkedin"
        ? `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
        : `https://wa.me/?text=${text}%20${url}`;

    window.open(
      destination,
      "_blank",
      "noopener,noreferrer"
    );
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        window.location.href.split("#")[0]
      );

      setMessage("Article link copied.");
    } catch {
      setMessage(
        "Unable to copy. Use your browser address bar."
      );
    }
  }

  return (
    <div className={styles.share}>
      <span className={styles.micro}>
        SHARE ARTICLE
      </span>

      <div className={styles.shareButtons}>
        <button
          type="button"
          onClick={() => share("linkedin")}
          aria-label="Share on LinkedIn"
          title="Share on LinkedIn"
        >
          <Share2 size={18} />
        </button>

        <button
          type="button"
          onClick={() => share("whatsapp")}
          aria-label="Share on WhatsApp"
          title="Share on WhatsApp"
        >
          <MessageCircle size={18} />
        </button>

        <button
          type="button"
          onClick={copyLink}
          aria-label="Copy article link"
          title="Copy article link"
        >
          <Link2 size={18} />
        </button>
      </div>

      <p
        className={styles.shareMessage}
        role="status"
      >
        {message}
      </p>
    </div>
  );
}