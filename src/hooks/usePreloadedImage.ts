import { useCallback, useEffect, useState } from 'react';
import { CloudinaryImage } from '@cloudinary/url-gen';

export interface LoadedImage {
  image: CloudinaryImage;
  url: string;
  width: number;
  height: number;
}

/** Generative transformations can take several seconds the first time; retry transient failures. */
const RETRY_DELAYS_MS = [2000, 5000];

/**
 * Flicker-free image swapping.
 *
 * Instead of pointing the visible <img> at a new URL (which blanks it while the
 * generative transformation runs), the new URL is fetched and decoded off-screen.
 * The previously displayed image stays on screen until the new one is fully ready,
 * then they're swapped in a single frame. Stale requests (the visitor clicked
 * another color before the last one finished) are discarded.
 */
export function usePreloadedImage(target: CloudinaryImage | null) {
  const url = target ? target.toURL() : null;
  const [loaded, setLoaded] = useState<LoadedImage | null>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    if (!target || !url) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let attempt = 0;

    const tryLoad = () => {
      const probe = new Image();
      probe.onload = async () => {
        try {
          await probe.decode();
        } catch {
          // decode() can reject for some formats even though the image is usable.
        }
        if (!cancelled) {
          setLoaded({ image: target, url, width: probe.naturalWidth, height: probe.naturalHeight });
        }
      };
      probe.onerror = () => {
        if (cancelled) return;
        const delay = RETRY_DELAYS_MS[attempt++];
        if (delay === undefined) {
          setFailedUrl(url);
        } else {
          timer = setTimeout(tryLoad, delay);
        }
      };
      probe.src = url;
    };

    tryLoad();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [target, url, retryToken]);

  const retry = useCallback(() => {
    setFailedUrl(null);
    setRetryToken((n) => n + 1);
  }, []);

  const hasError = url !== null && failedUrl === url;
  const isLoading = url !== null && loaded?.url !== url && !hasError;
  const isCurrent = url !== null && loaded?.url === url;

  return { loaded: url ? loaded : null, isLoading, isCurrent, hasError, retry };
}
