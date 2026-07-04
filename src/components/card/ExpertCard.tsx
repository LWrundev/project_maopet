"use client";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { LightbulbFilamentIcon } from "@phosphor-icons/react";

interface ExpertCardProps {
  expert: ExpertTalk;
}

export default function ExpertCard({ expert }: ExpertCardProps) {
  return (
    <>
      <div
        className="card h-100 border-0"
        style={{ backgroundColor: "transparent" }}
      >
        <div className="ratio ratio-1x1 mb-16">
          <Image
            src={expert.image}
            alt={expert.title}
            width={257}
            height={257}
            className={clsx(
              "object-fit-cover",
              "rounded-circle border-pm-2 border border-4",
            )}
          />
        </div>
        <div className="d-flex justify-content-center mb-20">
          <span
            className={clsx(
              "fw-bold fs-16 fs-md-20",
              "px-8 py-4",
              "bg-pm-1 border-pm-2 border border-2",
              "rounded-2",
            )}
          >
            {expert.title}
          </span>
        </div>
        <div className="d-flex align-items-center">
          <LightbulbFilamentIcon
            className="fs-20 fs-lg-24 me-4"
            style={{ lineHeight: 0 }}
          />

          <span className="fw-bold">{expert.job}</span>
        </div>
        <div className="mb-12">
          <span>－</span>
          <span className="fw-bold">{expert.name}</span>
        </div>
        <p>{expert.content}</p>
      </div>
    </>
  );
}
