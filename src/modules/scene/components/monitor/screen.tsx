import { useTexture } from '@react-three/drei';
import { useEffect, useMemo, useState } from 'react';
import { SRGBColorSpace, Texture, VideoTexture } from 'three';

import { ProjectType } from '_types/project';

/** Crops the texture to fill the screen without distortion (object-fit: cover). */
const cover = (
  texture: Texture,
  width: number,
  height: number,
  aspect: number
) => {
  const ratio = width / height / aspect;
  texture.repeat.set(Math.min(1, 1 / ratio), Math.min(1, ratio));
  texture.offset.set((1 - texture.repeat.x) / 2, (1 - texture.repeat.y) / 2);
};

/** Streams the video while `active`. Null until it is really playing. */
const useVideo = (src: string | undefined, active: boolean, aspect: number) => {
  const [texture, setTexture] = useState<VideoTexture | null>(null);

  useEffect(() => {
    if (!src || !active) return;

    const video = document.createElement('video');
    Object.assign(video, { muted: true, loop: true, playsInline: true, src });
    const videoTexture = new VideoTexture(video);
    videoTexture.colorSpace = SRGBColorSpace;

    const handlePlaying = () => {
      cover(videoTexture, video.videoWidth, video.videoHeight, aspect);
      setTexture(videoTexture);
    };
    video.addEventListener('playing', handlePlaying);
    // Autoplay can be refused (battery saver…): the still image stays visible.
    video.play().catch(() => undefined);

    return () => {
      video.removeEventListener('playing', handlePlaying);
      setTexture(null);
      video.pause();
      // Release the stream once the still image has replaced the video.
      setTimeout(() => {
        videoTexture.dispose();
        video.removeAttribute('src');
        video.load();
      }, 500);
    };
  }, [src, active, aspect]);

  return texture;
};

interface Props {
  project: ProjectType;
  aspect: number;
  active: boolean;
}

/** Content of a monitor: the project's picture, then its video if it has one. */
const Screen = ({ project, aspect, active }: Props) => {
  const source = useTexture(project.screen ?? project.image);
  const still = useMemo(() => {
    const texture = source.clone();
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    const { width, height } = texture.image as HTMLImageElement;
    cover(texture, width, height, aspect);
    return texture;
  }, [source, aspect]);
  useEffect(() => () => still.dispose(), [still]);

  const video = useVideo(project.video, active, aspect);

  return <meshBasicMaterial map={video ?? still} toneMapped={false} />;
};

export default Screen;
