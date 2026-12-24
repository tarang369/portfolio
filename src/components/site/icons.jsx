export function LocationIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.75" />
    </svg>
  );
}

export function ChatIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M3 4h18v13H10l-6 4v-4H3z" />
      <path d="M7 9h10M7 12h6" />
    </svg>
  );
}

export function ArrowUpRightIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        d="M7 17L17 7M9 7H17V15"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function ArrowDownIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        d="M12 5V19M12 19L18 13M12 19L6 13"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function SparkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        d="M12 2L13.89 8.11L20 10L13.89 11.89L12 18L10.11 11.89L4 10L10.11 8.11L12 2Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function SocialIcon({ kind }) {
  switch (kind) {
    case "linkedin":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M6.25 8.75H9.75V19H6.25V8.75ZM8 5A1.75 1.75 0 1 1 8 8.5A1.75 1.75 0 0 1 8 5Z" />
          <path d="M12.5 8.75H15.85V10.15H15.9C16.37 9.31 17.52 8.5 19.13 8.5C22 8.5 22.5 10.34 22.5 13.19V19H19V13.88C19 12.66 18.98 11.09 17.3 11.09C15.6 11.09 15.34 12.41 15.34 13.79V19H12.5V8.75Z" />
        </svg>
      );
    case "github":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.58 2 12.22C2 16.74 4.87 20.57 8.84 21.92C9.34 22.02 9.52 21.7 9.52 21.43V19.69C6.73 20.31 6.14 18.32 6.14 18.32C5.68 17.11 5.03 16.79 5.03 16.79C4.12 16.16 5.1 16.17 5.1 16.17C6.1 16.24 6.63 17.22 6.63 17.22C7.52 18.78 8.97 18.34 9.54 18.07C9.64 17.41 9.89 16.96 10.16 16.7C7.93 16.44 5.58 15.54 5.58 11.53C5.58 10.39 5.98 9.46 6.63 8.72C6.53 8.46 6.18 7.38 6.73 5.93C6.73 5.93 7.57 5.65 9.48 6.97C10.27 6.74 11.11 6.62 11.95 6.62C12.79 6.62 13.64 6.74 14.42 6.97C16.34 5.65 17.18 5.93 17.18 5.93C17.73 7.38 17.38 8.46 17.28 8.72C17.94 9.46 18.33 10.39 18.33 11.53C18.33 15.55 15.98 16.43 13.74 16.69C14.09 17.03 14.4 17.7 14.4 18.72V21.43C14.4 21.7 14.58 22.03 15.08 21.92C19.05 20.57 21.92 16.73 21.92 12.22C21.92 6.58 17.44 2 12 2Z" />
        </svg>
      );
    case "x":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M6.6 4H10.15L13.9 9.24L18.32 4H19.95L14.63 10.3L20.5 20H16.94L12.85 14.22L7.99 20H6.35L12.11 13.16L6.6 4Z" />
        </svg>
      );
    case "mail":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path
            d="M3.75 7.5L12 13.5L20.25 7.5M5.25 5.25H18.75C19.5784 5.25 20.25 5.92157 20.25 6.75V17.25C20.25 18.0784 19.5784 18.75 18.75 18.75H5.25C4.42157 18.75 3.75 18.0784 3.75 17.25V6.75C3.75 5.92157 4.42157 5.25 5.25 5.25Z"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
      );
    default:
      return null;
  }
}
