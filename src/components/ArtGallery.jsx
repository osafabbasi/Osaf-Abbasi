
import { useEffect, useState } from "react";

export default function ArtGallery({
  title = "Character Art",
  subtitle = "A collection of my artwork",
  artworks = [],
  onViewerChange,
}) {
  const [selected, setSelected] = useState(null);

  const closeViewer = () => {
  setSelected(null);
  onViewerChange?.(false);
};

  const showNext = () => {
    setSelected((current) => {
      const index = artworks.findIndex((art) => art.id === current.id);
      return artworks[(index + 1) % artworks.length];
    });
  };

  const showPrevious = () => {
    setSelected((current) => {
      const index = artworks.findIndex((art) => art.id === current.id);
      return artworks[(index - 1 + artworks.length) % artworks.length];
    });
  };

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeViewer();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrevious();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected, artworks]);

  return (
    <section className="min-h-screen w-full bg-[#111] text-white px-4 py-12 md:px-10">

      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-10">
        <h1 className="text-3xl md:text-5xl font-bold">
          {title}
        </h1>
        <p className="text-gray-400 mt-3">
          {subtitle}
        </p>
        <p className="text-sm text-gray-500 mt-2">
          {artworks.length} artworks
        </p>
      </div>

      {/* Pinterest Masonry Grid */}
      <div className="max-w-7xl mx-auto columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-4">

        {artworks.map((art) => (
          <button
            key={art.id}
            onClick={() => {
    setSelected(art);
    onViewerChange?.(true);
  }}
            className="w-full block mb-4 break-inside-avoid
              overflow-hidden rounded-xl bg-[#202020]
              text-left group cursor-pointer"
          >
            <div className="relative overflow-hidden">
              <img
                src={art.image}
                alt={art.title}
                loading="lazy"
                className="w-full h-auto object-cover
                  transition-transform duration-500
                  group-hover:scale-105"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0
                group-hover:bg-black/30 transition-all
                flex items-end p-4">
                <span className="text-white font-medium
                  opacity-0 group-hover:opacity-100
                  transition-opacity">
                  {art.title}
                </span>
              </div>
            </div>
          </button>
        ))}

      </div>

      {/* Fullscreen Artwork Viewer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/95
            flex flex-col md:flex-row"
          onClick={closeViewer}
        >
          {/* Close button */}
          <button
            onClick={closeViewer}
            aria-label="Close artwork viewer"
            className="absolute top-5 right-5 z-[60]
              text-white text-3xl hover:text-gray-400"
          >
            &times;
          </button>

          {/* Previous */}
          {artworks.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous artwork"
              className="absolute left-3 md:left-5 top-1/2
                -translate-y-1/2 z-[60] text-white
                text-3xl bg-black/50 rounded-full
                w-11 h-11 hover:bg-white/20"
            >
              &#8249;
            </button>
          )}

          {/* Artwork Preview */}
          <div
           className="h-[74dvh] w-full shrink-0
  flex items-center justify-center
  p-2 sm:p-4
  md:h-auto md:flex-1 md:min-h-0 md:p-10"

            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.title}
           className="max-w-full max-h-full w-full
  object-contain rounded-lg"
            />
          </div>

          {/* Details Panel */}
          <aside
            className="h-[26dvh] w-full shrink-0
  bg-[#181818] p-3 sm:p-4 overflow-y-auto
  md:h-auto md:w-[350px] md:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs uppercase tracking-widest
              text-gray-500">
              {selected.category || title}
            </span>

            <h2 className="text-2xl font-bold mt-4">
              {selected.title}
            </h2>

            <p className="text-gray-400 mt-4 leading-7">
              {selected.description}
            </p>

            {selected.software && (
              <div className="mt-7 ">
                <h3 className="text-sm font-semibold text-gray-300">
                  Software
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  {selected.software}
                </p>
              </div>
            )}

            {selected.year && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-gray-300">
                  Year
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  {selected.year}
                </p>
              </div>
            )}

            {selected.tags?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-2
                      rounded-full bg-white/10 text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {artworks.length > 1 && (
              <div className="mt-10 flex  gap-3">
                <button
                  onClick={showPrevious}
                  className="flex-1 border border-white/20
                    rounded-lg py-3 hover:bg-white/10"
                >
                  Previous
                </button>
                <button
                  onClick={showNext}
                  className="flex-1 border border-white/20
                    rounded-lg py-3 hover:bg-white/10"
                >
                  Next
                </button>

               
              </div>
            )}
             <div className=" pt-[10%] px-[20%]">Use ESC key to exit</div>
          </aside>

          {/* Next */}
          {artworks.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next artwork"
              className="absolute right-3 md:right-[370px]
                top-1/2 -translate-y-1/2 z-[60]
                text-white text-3xl bg-black/50
                rounded-full w-11 h-11 hover:bg-white/20"
            >
              &#8250;
            </button>
          )}
        </div>
      )}
    </section>
  );
}
