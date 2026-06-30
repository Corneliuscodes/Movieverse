"use client";

import { useEffect, useState } from "react";
import { CloseOutlined } from "@ant-design/icons";

type TrailerModalProps = {
  trailerUrl: string;
  title: string;
};

export default function TrailerModal({ trailerUrl, title }: TrailerModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setIsLoading(true);

    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [isOpen, trailerUrl]);

  const closeModal = () => {
    setIsOpen(false);
    setIsLoading(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex cursor-pointer items-center justify-center rounded-[10px] bg-button px-8 py-2"
      >
        <span className="text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-4 w-4"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <p className="pl-2 font-bold text-white">Watch Trailer</p>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4">
          <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-black">
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
              aria-label="Close trailer"
            >
              <CloseOutlined />
            </button>
            <div className="aspect-video w-full">
              {isLoading ? (
                <div className="flex h-full w-full items-center justify-center bg-black">
                  <div className="h-12 w-12 animate-spin rounded-full border-4 border-white border-t-transparent" />
                </div>
              ) : (
                <iframe
                  src={trailerUrl}
                  title={`${title} trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
