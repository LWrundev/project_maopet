"use client";
import clsx from "clsx";
import { useFav } from "@/customHook/useFav";
import { HeartStraightIcon } from "@phosphor-icons/react";
import { useState } from "react";

export default function FavBtn({
  productId,
  className,
  iconColor,
}: {
  productId: string;
  className?: string;
  iconColor?: string;
}) {
  const { isFav, toggleFav } = useFav(productId);
  const [isBouncing, setIsBouncing] = useState(false);
  const handleIcon = () => {
    toggleFav();
    setIsBouncing(true);
  };
  return (
    <>
      <button
        type="button"
        className={clsx(
          "btn p-lg-8 p-12",
          "rounded-circle",
          "btn-fav",
          isBouncing && "is-bouncing",
          className,
        )}
        onClick={handleIcon}
        onAnimationEnd={() => {
          setIsBouncing(false);
        }}
      >
        <HeartStraightIcon
          size={32}
          className={clsx("fs-24 fs-lg-32", iconColor)}
          weight={isFav ? "fill" : "regular"}
        />
      </button>
    </>
  );
}
