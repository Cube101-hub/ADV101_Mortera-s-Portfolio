const styles = `
  :root {
    color-scheme: dark;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    --canvas: #08080a;
    --surface: #111115;
    --line: #1f1f24;
    --text: #fafafa;
    --muted: #9a9aa2;
    --accent: #dc2626;
    --accent-hover: #ef4444;
    --mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
    scroll-behavior: smooth;
    scroll-padding-top: 88px;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    min-width: 320px;
    margin: 0;
    background: var(--canvas);
    color: var(--text);
    font-size: 16px;
    line-height: 1.65;
  }

  button,
  input,
  textarea {
    color: inherit;
    font: inherit;
  }

  button,
  a {
    -webkit-tap-highlight-color: transparent;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  textarea:focus-visible {
    outline: 1px solid var(--text);
    outline-offset: 4px;
  }

  .container {
    width: min(100%, 1260px);
    margin-inline: auto;
    padding-inline: 40px;
  }

  .topbar {
    position: sticky;
    z-index: 5;
    top: 0;
    border-bottom: 1px solid var(--line);
    background: rgb(8 8 10 / 94%);
    backdrop-filter: blur(12px);
  }

  .topbar-inner {
    display: flex;
    min-height: 72px;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .logo {
    flex: 0 0 auto;
    font-size: 1.04rem;
    font-weight: 720;
    letter-spacing: -0.07em;
  }

  .logo-period {
    color: var(--accent);
  }

  .nav {
    display: flex;
    align-items: center;
    gap: clamp(18px, 3vw, 30px);
  }

  .nav a {
    position: relative;
    padding-block: 5px;
    color: var(--muted);
    font-size: 0.9rem;
    transition: color 160ms ease;
  }

  .nav a::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 1px;
    background: var(--text);
    content: "";
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 180ms ease;
  }

  .nav a:hover {
    color: var(--text);
  }

  .nav a:hover::after {
    transform: scaleX(1);
  }

  .menu-toggle {
    display: none;
  }

  .content-layout {
    display: grid;
    grid-template-columns: 350px minmax(0, 1fr);
    align-items: start;
    gap: 64px;
  }

  .profile-sidebar {
    position: sticky;
    top: 88px;
    align-self: start;
    padding-block: 64px 32px;
  }

  .portrait {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 5;
    margin: 0 0 25px;
    overflow: hidden;
    border: 1px solid #242429;
    border-radius: 6px;
    background: var(--surface);
    transition: border-color 0.25s ease, transform 0.3s ease;
  }

  .portrait::after {
    position: absolute;
    z-index: 1;
    inset: 0;
    background: linear-gradient(to top, rgb(8 8 10 / 78%), transparent 55%);
    content: "";
    pointer-events: none;
  }

  .portrait img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 18%;
    filter: contrast(1.04) saturate(0.85);
    transition: filter 0.3s ease, transform 0.3s ease;
  }

  .portrait:hover {
    border-color: var(--accent);
  }

  .portrait:hover img {
    filter: contrast(1.06) saturate(1.05);
    transform: scale(1.015);
  }

  .portrait-caption {
    position: absolute;
    z-index: 2;
    bottom: 11px;
    left: 12px;
    color: #e4e4e7;
    font-family: var(--mono);
    font-size: 0.61rem;
    letter-spacing: 0.07em;
  }

  .portrait-accent {
    position: absolute;
    z-index: 2;
    right: 12px;
    bottom: 14px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent);
  }

  .status-line {
    display: flex;
    align-items: center;
    gap: 9px;
    margin: 0 0 14px;
    color: var(--muted);
    font-size: 0.75rem;
  }

  .status-dot {
    width: 6px;
    height: 6px;
    flex: 0 0 auto;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 0 3px rgb(220 38 38 / 12%);
    animation: pulse 2.2s ease-out infinite;
  }

  @keyframes pulse {
    70% {
      box-shadow: 0 0 0 7px rgb(220 38 38 / 0%);
    }

    100% {
      box-shadow: 0 0 0 3px rgb(220 38 38 / 0%);
    }
  }

  h1,
  h2,
  h3,
  p {
    margin-top: 0;
  }

  .profile-sidebar h1 {
    margin-bottom: 12px;
    font-size: clamp(2rem, 3vw, 2.25rem);
    font-weight: 620;
    letter-spacing: -0.06em;
    line-height: 1.15;
  }

  .profile-role {
    margin-bottom: 9px;
    color: #d3d3d7;
    font-size: 0.9375rem;
  }

  .profile-location,
  .local-time {
    color: var(--muted);
    font-family: var(--mono);
    font-size: 0.75rem;
  }

  .profile-location {
    margin-bottom: 2px;
  }

  .local-time {
    display: block;
    margin-bottom: 17px;
  }

  .profile-bio {
    margin-bottom: 19px;
    color: var(--muted);
    font-size: 0.96875rem;
    line-height: 1.72;
  }

  .profile-actions,
  .profile-links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 15px;
  }

  .primary-link {
    display: inline-flex;
    min-height: 39px;
    align-items: center;
    justify-content: center;
    padding: 8px 13px;
    background: var(--accent);
    color: #fff;
    font-size: 0.78rem;
    font-weight: 640;
    transition: background 160ms ease, transform 160ms ease;
  }

  .primary-link:hover {
    transform: translateY(-1px);
    background: var(--accent-hover);
  }

  .profile-links {
    margin-top: 16px;
  }

  .text-link,
  .copy-button {
    color: #b7b7bb;
    font-size: 0.77rem;
    transition: color 160ms ease;
  }

  .text-link:hover,
  .copy-button:hover {
    color: var(--text);
  }

  .arrow-link::after {
    display: inline-block;
    margin-left: 4px;
    color: var(--muted);
    content: "↗";
    transition: color 160ms ease, transform 160ms ease;
  }

  .arrow-link:hover::after {
    color: var(--accent);
    transform: translate(2px, -2px);
  }

  .copy-button {
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
  }

  .content-stream {
    min-width: 0;
    padding-block: 42px 72px;
  }

  .section {
    width: 100%;
    margin: 0;
    padding: 20px 0 0;
    border-top: 1px solid var(--line);
    scroll-margin-top: 92px;
  }

  .section + .section {
    margin-top: 46px;
  }

  .section-header {
    display: flex;
    align-items: baseline;
    gap: 12px;
    margin-bottom: 17px;
  }

  .section-index,
  .project-index,
  .project-tags,
  .experience-date,
  .stack-label {
    color: var(--muted);
    font-family: var(--mono);
    font-size: 0.68rem;
  }

  .section-title {
    margin: 0;
    font-size: 1.3rem;
    font-weight: 570;
    letter-spacing: -0.025em;
  }

  .filter-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 19px;
    margin-bottom: 10px;
    border-bottom: 1px solid var(--line);
  }

  .filter-button {
    position: relative;
    padding: 7px 0 10px;
    border: 0;
    background: transparent;
    color: var(--muted);
    font-size: 0.875rem;
    cursor: pointer;
    transition: color 150ms ease;
  }

  .filter-button::after {
    position: absolute;
    right: 0;
    bottom: -1px;
    left: 0;
    height: 1px;
    background: var(--accent);
    content: "";
    transform: scaleX(0);
    transition: transform 150ms ease;
  }

  .filter-button:hover,
  .filter-button[aria-pressed="true"] {
    color: var(--text);
  }

  .filter-button[aria-pressed="true"]::after {
    transform: scaleX(1);
  }

  .project-list {
    border-bottom: 1px solid var(--line);
  }

  .project-row {
    display: grid;
    width: 100%;
    grid-template-columns: 30px minmax(0, 1fr) minmax(100px, auto) 14px;
    align-items: center;
    gap: 11px;
    padding: 16px 0;
    border: 0;
    border-top: 1px solid var(--line);
    background: transparent;
    text-align: left;
    cursor: pointer;
  }

  .project-index {
    align-self: start;
    padding-top: 3px;
  }

  .project-copy {
    min-width: 0;
  }

  .project-title {
    display: block;
    margin-bottom: 3px;
    color: #e9e9eb;
    font-size: 1.0625rem;
    font-weight: 530;
    letter-spacing: -0.012em;
    transition: color 150ms ease;
  }

  .project-description {
    display: block;
    color: var(--muted);
    font-size: 0.9375rem;
    line-height: 1.55;
  }

  .project-tags {
    text-align: right;
    white-space: nowrap;
  }

  .project-arrow {
    color: #66666d;
    transition: color 150ms ease, transform 150ms ease;
  }

  .project-row:hover .project-title {
    color: var(--text);
  }

  .project-row:hover .project-arrow {
    color: var(--accent);
    transform: translateX(3px);
  }

  .experience-list {
    display: grid;
  }

  .experience-row {
    display: grid;
    grid-template-columns: 115px minmax(0, 1fr);
    gap: 16px;
    padding-block: 16px;
    border-top: 1px solid var(--line);
  }

  .experience-row:last-child {
    border-bottom: 1px solid var(--line);
  }

  .experience-date {
    padding-top: 3px;
    white-space: nowrap;
  }

  .experience-title {
    margin-bottom: 3px;
    font-size: 1.0625rem;
    font-weight: 540;
  }

  .experience-institution {
    margin-bottom: 5px;
    color: #babac0;
    font-size: 0.9375rem;
  }

  .experience-impact {
    margin-bottom: 0;
    color: var(--muted);
    font-size: 0.9375rem;
  }

  .certification-list {
    display: grid;
  }

  .certification-row {
    display: grid;
    grid-template-columns: 115px minmax(0, 1fr);
    gap: 16px;
    padding-block: 16px;
    border-top: 1px solid var(--line);
  }

  .certification-row:last-child {
    border-bottom: 1px solid var(--line);
  }

  .certification-date,
  .certification-metadata {
    color: var(--muted);
    font-family: var(--mono);
    font-size: 0.68rem;
  }

  .certification-date {
    padding-top: 3px;
    white-space: nowrap;
  }

  .certification-heading {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px 16px;
  }

  .certification-title {
    margin-bottom: 3px;
    color: var(--text);
    font-size: 1.0625rem;
    font-weight: 540;
  }

  .certification-links {
    display: flex;
    flex: 0 0 auto;
    gap: 12px;
    font-size: 0.75rem;
  }

  .certification-verify {
    color: #d7d7da;
    transition: color 150ms ease;
  }

  .certification-verify:hover,
  .certification-verify:hover::after {
    color: var(--accent);
  }

  .certification-pdf {
    color: var(--muted);
    transition: color 150ms ease;
  }

  .certification-pdf:hover {
    color: var(--text);
  }

  .certification-metadata {
    margin: 0;
    line-height: 1.6;
  }

  .stack-list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
  }

  .stack-row {
    padding-top: 11px;
    border-top: 1px solid var(--line);
  }

  .stack-label {
    margin-bottom: 7px;
  }

  .stack-values {
    margin: 0;
    color: #d3d3d7;
    font-size: 0.76rem;
    line-height: 1.8;
  }

  .contact-intro {
    margin-bottom: 17px;
    color: var(--muted);
    font-size: 0.78rem;
  }

  .contact-email-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;
    margin-bottom: 18px;
  }

  .contact-email {
    color: #d7d7da;
    font-family: var(--mono);
    font-size: 0.74rem;
  }

  .message-form {
    display: grid;
    max-width: 560px;
    gap: 14px;
  }

  .field {
    display: grid;
    gap: 5px;
  }

  .field label {
    color: var(--muted);
    font-size: 0.72rem;
  }

  .field input,
  .field textarea {
    width: 100%;
    padding: 8px 0;
    border: 0;
    border-bottom: 1px solid #333337;
    border-radius: 0;
    background: transparent;
    color: var(--text);
    font-size: 0.82rem;
  }

  .field input:focus,
  .field textarea:focus {
    border-bottom-color: var(--text);
    outline: none;
  }

  .field textarea {
    min-height: 68px;
    resize: vertical;
  }

  .field input::placeholder,
  .field textarea::placeholder {
    color: #5e5e64;
  }

  .form-bottom {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 13px;
  }

  .send-button {
    min-height: 36px;
    padding: 7px 12px;
    border: 1px solid var(--accent);
    background: var(--accent);
    color: white;
    font-size: 0.75rem;
    cursor: pointer;
    transition: background 150ms ease, border-color 150ms ease;
  }

  .send-button:hover {
    border-color: var(--accent-hover);
    background: var(--accent-hover);
  }

  .form-status {
    margin: 0;
    color: var(--muted);
    font-size: 0.74rem;
  }

  .site-footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 14px;
    padding-block: 23px 34px;
    border-top: 1px solid var(--line);
    color: #68686f;
    font-size: 0.69rem;
  }

  .site-footer p {
    margin: 0;
  }

  .project-dialog {
    width: min(100% - 32px, 560px);
    max-height: min(82vh, 700px);
    padding: 0;
    overflow: auto;
    border: 1px solid #303036;
    background: var(--canvas);
    color: var(--text);
  }

  .project-dialog::backdrop {
    background: rgb(0 0 0 / 78%);
    backdrop-filter: blur(4px);
  }

  .dialog-inner {
    padding: clamp(22px, 5vw, 34px);
  }

  .dialog-topline {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 22px;
  }

  .dialog-index,
  .dialog-category {
    color: var(--muted);
    font-family: var(--mono);
    font-size: 0.68rem;
  }

  .dialog-close {
    width: 32px;
    height: 32px;
    border: 1px solid var(--line);
    background: transparent;
    color: var(--muted);
    font-size: 1rem;
    cursor: pointer;
  }

  .dialog-title {
    margin-bottom: 11px;
    font-size: clamp(1.35rem, 4vw, 1.8rem);
    font-weight: 580;
    letter-spacing: -0.04em;
    line-height: 1.2;
  }

  .dialog-overview {
    margin-bottom: 24px;
    color: var(--muted);
    font-size: 0.86rem;
  }

  .dialog-detail {
    padding-block: 14px;
    border-top: 1px solid var(--line);
  }

  .dialog-detail h3 {
    margin-bottom: 5px;
    color: #c6c6cb;
    font-family: var(--mono);
    font-size: 0.68rem;
    font-weight: 500;
    text-transform: uppercase;
  }

  .dialog-detail p {
    margin: 0;
    color: var(--muted);
    font-size: 0.82rem;
  }

  .dialog-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 18px;
    color: #c6c6cb;
    font-family: var(--mono);
    font-size: 0.67rem;
  }

  .dialog-github {
    display: inline-block;
    margin-top: 22px;
    color: #dedee2;
    font-size: 0.78rem;
  }

  .toast {
    position: fixed;
    z-index: 10;
    right: 22px;
    bottom: 22px;
    max-width: calc(100vw - 44px);
    padding: 10px 14px;
    border: 1px solid #333337;
    background: var(--surface);
    color: var(--text);
    font-size: 0.77rem;
    opacity: 0;
    pointer-events: none;
    transform: translateY(8px);
    transition: opacity 180ms ease, transform 180ms ease;
  }

  .toast.is-visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (max-width: 860px) {
    .content-layout {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
    }

    .profile-sidebar {
      position: static;
      padding-block: 46px 8px;
    }

    .profile-sidebar .profile-bio {
      max-width: 620px;
    }

    .content-stream {
      padding-block: 35px 58px;
    }
  }

  @media (max-width: 620px) {
    .container {
      padding-inline: 20px;
    }

    .topbar-inner {
      position: relative;
      min-height: 64px;
    }

    .menu-toggle {
      display: inline-flex;
      width: 36px;
      height: 36px;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--line);
      background: transparent;
      cursor: pointer;
    }

    .menu-icon,
    .menu-icon::before,
    .menu-icon::after {
      display: block;
      width: 15px;
      height: 1px;
      background: var(--text);
    }

    .menu-icon {
      position: relative;
    }

    .menu-icon::before,
    .menu-icon::after {
      position: absolute;
      left: 0;
      content: "";
    }

    .menu-icon::before {
      top: -5px;
    }

    .menu-icon::after {
      top: 5px;
    }

    .nav {
      position: absolute;
      top: calc(100% + 1px);
      right: 20px;
      left: 20px;
      display: none;
      align-items: stretch;
      gap: 0;
      padding: 8px 14px;
      border: 1px solid var(--line);
      background: var(--surface);
    }

    .nav.is-open {
      display: grid;
    }

    .nav a {
      padding-block: 10px;
      font-size: 0.78rem;
    }

    .nav a::after {
      display: none;
    }

    .profile-sidebar {
      padding-top: 39px;
    }

    .profile-sidebar h1 {
      max-width: 520px;
      font-size: clamp(1.9rem, 8vw, 2.25rem);
    }

    .project-row {
      grid-template-columns: 27px minmax(0, 1fr) 13px;
      gap: 10px;
    }

    .project-tags {
      display: none;
    }

    .stack-list {
      grid-template-columns: 1fr;
      gap: 0;
    }

    .stack-row {
      display: grid;
      grid-template-columns: 112px minmax(0, 1fr);
      gap: 14px;
      padding-block: 12px;
    }

    .stack-label {
      margin: 0;
    }
  }

  @media (max-width: 420px) {
    .experience-row {
      grid-template-columns: 1fr;
      gap: 4px;
    }

    .certification-row {
      grid-template-columns: 1fr;
      gap: 4px;
    }

    .experience-date {
      font-size: 0.64rem;
    }

    .certification-date {
      font-size: 0.64rem;
    }

    .site-footer {
      flex-direction: column;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export function injectStyles() {
  const style = document.createElement("style");
  style.textContent = styles;
  document.head.append(style);
  return style;
}
