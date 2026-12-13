import { useState, useRef, useEffect, useCallback, forwardRef } from 'react';

/*
  Image with a fade-in. Loading is left to the browser (native loading="lazy"):
  the old IntersectionObserver gate kept src unset until the observer fired, so
  images inside zero-height, transformed or initially hidden parents never
  loaded. An image that is already complete (cached) is shown at once.
*/
const LazyImage = forwardRef(({ src, alt, className = '', onError, onLoad, loading = 'lazy', style, ...props }, ref) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef(null);

  const setRefs = useCallback(
    (node) => {
      imgRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  useEffect(() => {
    setIsLoaded(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setIsLoaded(true);
  }, [src]);

  const handleLoad = (e) => {
    setIsLoaded(true);
    if (onLoad) onLoad(e);
  };

  const handleError = (e) => {
    if (onError) onError(e);
  };

  return (
    <img
      ref={setRefs}
      src={src}
      alt={alt}
      className={`${className} ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
      loading={loading}
      decoding="async"
      onLoad={handleLoad}
      onError={handleError}
      style={style}
      {...props}
    />
  );
});

LazyImage.displayName = 'LazyImage';

export default LazyImage;
