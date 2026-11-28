import { useState, type ImgHTMLAttributes } from "react";
import { Utensils } from "lucide-react";

type SafeImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  fallbackLabel?: string;
};

export function SafeImage({ fallbackLabel, className, alt, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={className ? `${className} img-fallback` : "img-fallback"}
        role="img"
        aria-label={alt ?? fallbackLabel ?? "Imagen no disponible"}
      >
        <Utensils aria-hidden="true" />
        {fallbackLabel && <span>{fallbackLabel}</span>}
      </div>
    );
  }

  return (
    <img
      {...props}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
