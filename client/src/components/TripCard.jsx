import TagList from "./TagList";
import ThumbnailList from "./ThumbnailList";
import CopyLinkButton from "./CopyLinkButton";
import { truncate } from "../utils/text";

function TripCard({ trip, onTagClick }) {
  return (
    <article className="mb-10 flex gap-6">
      <img
        className="h-40 w-60 shrink-0 rounded-3xl object-cover"
        src={trip.photos[0]}
        alt={trip.title}
      />
      <div className="flex-1">
        <h2 className="mb-1 text-xl font-semibold">
          <a className="text-gray-900" href={trip.url} target="_blank" rel="noreferrer">
            {trip.title}
          </a>
        </h2>
        <p className="text-xs text-gray-500">{truncate(trip.description, 100)}</p>
        <a
          className="block text-xs text-sky-500 underline"
          href={trip.url}
          target="_blank"
          rel="noreferrer"
        >
          อ่านต่อ
        </a>
        <TagList tags={trip.tags} onTagClick={onTagClick} />
        <div className="flex items-end justify-between">
          <ThumbnailList photos={trip.photos.slice(1, 4)} title={trip.title} />
          <CopyLinkButton link={trip.url} />
        </div>
      </div>
    </article>
  );
}

export default TripCard;