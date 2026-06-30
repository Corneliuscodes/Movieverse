"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

type ActionButtonProps = {
  movieId: number;
};

export default function ActionButton({ movieId }: ActionButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    startTransition(() => {
      router.push(`/movies/${movieId}`);
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      aria-busy={isPending}
      className={`absolute bottom-3 left-1/2 flex min-w-[7.5rem] cursor-pointer -translate-x-1/2 items-center justify-center rounded-sm bg-button px-4 py-2 text-sm font-semibold text-white transition-all duration-300 ${
        isPending
          ? "translate-y-0 opacity-100"
          : "translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
      }`}
    >
      {isPending ? (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
          aria-hidden
        />
      ) : (
        "Watch now"
      )}
    </button>
  );
}
