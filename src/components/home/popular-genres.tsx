import Image from "next/image";

type GenreCardProps = {
  title: string;
  image: string;
  subtitle?: string;
  className?: string;
};

function GenreCard({ title, image, className}: GenreCardProps) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl ${className}`}
    >
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
        aria-hidden
      />
      <div className="absolute bottom-4 left-4 text-white">
        <h3 className="text-xl font-bold tracking-wide md:text-2xl">{title}</h3>
      </div>
    </article>
  );
}

const genres = [
  {
    title: "SCI-FI",
    image: "/scifi.jpg",
    className:
      "col-span-2 min-h-[240px] md:col-span-1 md:row-span-2 md:min-h-0 md:h-full",
  },
  {
    title: "HORROR",
    image: "/horro.jpg",
    className: "min-h-[140px] md:min-h-0 md:h-full",
  },
  {
    title: "ACTION",
    image: "/action.jpg",
    className: "min-h-[140px] md:min-h-0 md:h-full",
  },
  {
    title: "ROMANCE",
    image: "/romance.jpg",
    className: "col-span-2 min-h-[140px] md:col-span-2 md:min-h-0 md:h-full",
  },
];

export default function GenreGrid() {
  return (
    <section className="p-6">
      <div className="mb-6 flex items-center ">
        <div className="relative">
          <p className="text-lg font-bold">Popular Genres</p>
          <div className="absolute bottom-0 left-0 w-1/2 border-b-2 border-button"></div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 md:h-[480px] md:grid-cols-3 md:grid-rows-2 md:gap-4">
        {genres.map((genre) => (
          <GenreCard
            key={genre.title}
            title={genre.title}
            image={genre.image}
            className={genre.className}
          />
        ))}
      </div>
    </section>
  );
}
