import React, { useEffect, useRef } from 'react';

// A YouTube player in a full-screen overlay. Click outside the video, the close button, or press Escape to close.
const VideoModal = ({ isOpen, videoId, onClose }) => {
  const overlay = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    overlay.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !videoId) return null;

  return (
    <div
      ref={overlay}
      className="fixed inset-0 z-[1000000] flex items-center justify-center bg-black/50 cursor-pointer p-4 sm:p-10"
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="You just opened the modal video"
      onClick={onClose}
    >
      <div className="relative w-full max-w-[940px] aspect-video max-h-full" onClick={(e) => e.stopPropagation()}>
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&cc_load_policy=1&controls=1&fs=1&rel=0`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <button
          type="button"
          className="absolute -top-9 right-0 h-8 w-8 text-3xl leading-none text-white cursor-pointer"
          aria-label="Close the modal by clicking here"
          onClick={onClose}
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default VideoModal;
