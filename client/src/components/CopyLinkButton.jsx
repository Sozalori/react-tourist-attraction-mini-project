function CopyLinkButton({ link }) {
    return (
      <button
        type="button"
        title="คัดลอกลิงก์"
        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-sky-500 text-sky-500 hover:bg-sky-50"
        onClick={() => navigator.clipboard.writeText(link)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      </button>
    );
  }
  
  export default CopyLinkButton;