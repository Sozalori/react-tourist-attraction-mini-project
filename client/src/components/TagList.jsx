function TagList({ tags, onTagClick }) {
  return (
    <p className="mb-3 mt-1 text-xs text-gray-600">
      หมวด
      {tags.map((tag, index) => (
        <span key={index}>
          {index > 0 && index === tags.length - 1 ? " และ " : " "}
          <button
            type="button"
            className="cursor-pointer underline"
            onClick={() => onTagClick(tag)}
          >
            {tag}
          </button>
        </span>
      ))}
    </p>
  );
}

export default TagList;