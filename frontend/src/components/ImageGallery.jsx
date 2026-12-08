import React, { useEffect, useRef, useState } from 'react';
import LazyComponent from './LazyComponent';

const ImageGallery = ({ images = [], title = 'Photos', loading = false }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const thumbnailSliderRef = useRef(null);
  const safeImages = Array.isArray(images) ? images.filter((item) => item?.image || item?.url) : [];

  // useEffect(() => {
  //   setSelectedIndex(0);
  // }, [images]);

  useEffect(() => {
    const slider = thumbnailSliderRef.current;

    if (!slider) return undefined;

    const updateScrollState = () => {
      setCanScrollPrev(slider.scrollLeft > 0);
      setCanScrollNext(slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 1);
    };

    updateScrollState();
    slider.addEventListener('scroll', updateScrollState);
    window.addEventListener('resize', updateScrollState);

    return () => {
      slider.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [safeImages.length, selectedIndex]);

  const scrollThumbnails = (direction) => {
    thumbnailSliderRef.current?.scrollBy({
      left: direction * thumbnailSliderRef.current.clientWidth * 0.8,
      behavior: 'smooth',
    });
  };

  if (loading) {
    return <div className="w-full h-[28rem] rounded-lg bg-dark-4/50 animate-pulse" aria-label="Loading photos" />;
  }

  if (!safeImages.length) {
    return <div className="w-full rounded-lg border border-dark-2/40 p-8 text-center text-dark-2">No photos available</div>;
  }

  const selectedImage = safeImages[selectedIndex];
  const selectedUrl = selectedImage.image || selectedImage.url;

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="relative flex min-h-[18rem] items-center justify-center overflow-hidden rounded-lg bg-dark-5 md:min-h-[28rem]">
        <img
          className="max-h-[28rem] w-full object-contain"
          src={selectedUrl}
          alt={selectedImage.caption || `${title} photo ${selectedIndex + 1}`}
        />
        <span className="absolute bottom-3 right-3 rounded bg-dark-5/80 px-3 py-1 p3 text-white">
          {selectedIndex + 1} / {safeImages.length}
        </span>
      </div>

      {safeImages.length > 1 && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollThumbnails(-1)}
            disabled={!canScrollPrev}
            className="shrink-0 rounded bg-dark-4 px-3 py-2 text-white disabled:opacity-40"
            aria-label="Previous photos"
          >
            &lt;
          </button>

          <div
            ref={thumbnailSliderRef}
            className="flex min-w-0 flex-1 gap-2 overflow-x-auto scroll-smooth"
            aria-label={`${title} thumbnails`}
          >
            {safeImages.map((image, index) => {
              if (index === selectedIndex) return null;

              const imageUrl = image.image || image.url;

              return (
                <button
                  key={image.id || imageUrl || index}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="aspect-square w-20 shrink-0 overflow-hidden rounded border-2 border-transparent bg-dark-5 opacity-70 transition-opacity hover:opacity-100"
                  aria-label={`View ${title.toLowerCase()} photo ${index + 1}`}
                  aria-pressed={false}
                >

                  <LazyComponent>
                    <img className="h-full w-full object-cover" src={imageUrl} alt="" loading="lazy" />
                  </LazyComponent>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollThumbnails(1)}
            disabled={!canScrollNext}
            className="shrink-0 rounded bg-dark-4 px-3 py-2 text-white disabled:opacity-40"
            aria-label="Next photos"
          >
            &gt;
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageGallery;