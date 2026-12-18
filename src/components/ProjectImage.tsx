import Image from "next/image";
import { BLUR_DATA_URL } from "../lib/blur-data-url";
import type { ImageAsset } from "../data/projects";

type ProjectImageProps = {
  image: ImageAsset;
  sizes: string;
  className?: string;
  priority?: boolean;
};

const ProjectImage = ({
  image,
  sizes,
  className,
  priority = false,
}: ProjectImageProps) => {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      quality={75}
      sizes={sizes}
      placeholder={image.unoptimized ? undefined : "blur"}
      blurDataURL={image.unoptimized ? undefined : BLUR_DATA_URL}
      unoptimized={image.unoptimized}
      className={className}
    />
  );
};

export default ProjectImage;
