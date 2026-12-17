function ThumbnailList({ photos, title }) {
  return (
    <div className="flex gap-5">
      {photos.map((photo, index) => (
        <img
          key={index}
          className="h-16 w-16 rounded-lg object-cover"
          src={photo}
          alt={`${title} ${index + 2}`}
        />
      ))}
    </div>
  );
}

export default ThumbnailList;