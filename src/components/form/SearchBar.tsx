//navbar的搜尋功能

"use client";
import clsx from "clsx";
import { useRouter } from "next/navigation";
import { useState } from "react";
export default function SearchBar() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");

  const handleSubmit = () => {
    if (!keyword.trim()) return;
    router.push(`/productlist?keyword=${encodeURIComponent(keyword)}`);
  };
  return (
    <>
      <div className="w-100">
        <input
          type="search"
          name="search"
          id="search"
          autoComplete="off"
          value={keyword}
          className="header-search-bar bg-sd-1 w-100 border-0"
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
      </div>
    </>
  );
}
