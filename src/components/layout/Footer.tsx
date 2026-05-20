"use client";
import clsx from "clsx";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import {
  InstagramLogoIcon,
  FacebookLogoIcon,
  HeadsetIcon,
} from "@phosphor-icons/react";
export default function Footer() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsClient(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <footer className={clsx("bg-sd-1 py-lg-80 py-24")}>
        <section
          className={clsx(
            "container",
            "d-flex flex-column flex-lg-row justify-content-lg-between",
            "mb-lg-0 mb-24",
          )}
        >
          <Link href="/" className="mb-24 text-center">
            <Image
              src="/images/icon/Logo-petshop.svg"
              alt="logo"
              width={147}
              height={40}
              priority
            />
          </Link>
          <nav className="">
            <ul
              className={clsx(
                "navbar-nav mb-lg-24 mb-16",
                "flex-column gap-12",
                "flex-lg-row gap-lg-40",
                "align-content-center",
                "justify-content-center",
              )}
            >
              <li className="nav-item">
                <Link
                  href="/product"
                  className={clsx("nav-link fs-16 py-4 text-center")}
                >
                  商品分類
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/product"
                  className={clsx("nav-link fs-16 py-4 text-center")}
                >
                  關於毛適家
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/product"
                  className={clsx("nav-link fs-16 py-4 text-center")}
                >
                  專欄文章
                </Link>
              </li>
            </ul>
            <ul
              className={clsx(
                "navbar-nav",
                "justify-content-center flex-row",
                "justify-content-lg-end",
                "gap-lg-12 gap-4",
              )}
            >
              <li className={clsx("nav-item")}>
                <Link
                  href="/product"
                  className={clsx("nav-link btn-icon p-lg-12 p-8")}
                >
                  {isClient && (
                    <FacebookLogoIcon
                      weight="fill"
                      className={clsx("fs-20 fs-lg-32")}
                    />
                  )}
                </Link>
              </li>
              <li className={clsx("nav-item")}>
                <Link
                  href="/product"
                  className={clsx("nav-link btn-icon p-lg-12 p-8")}
                >
                  {isClient && (
                    <InstagramLogoIcon className={clsx("fs-20 fs-lg-32")} />
                  )}
                </Link>
              </li>
              <li className={clsx("nav-item")}>
                <Link
                  href="/product"
                  className={clsx("nav-link btn-icon p-lg-12 p-8")}
                >
                  {isClient && (
                    <HeadsetIcon
                      weight="fill"
                      className={clsx("fs-20 fs-lg-32")}
                    />
                  )}
                </Link>
              </li>
            </ul>
          </nav>
        </section>
        <section className="container">
          <div
            className={clsx(
              "d-flex flex-column align-items-center gap-8",
              "align-items-lg-start gap-12",
            )}
          >
            <span className={clsx("fs-14 fs-lg-20")}>毛適家股份有限公司</span>
            <span className={clsx("fs-14 fs-lg-20")}>
              100台北市中正區重慶南路一段122號
            </span>
            <span className={clsx("fs-14 fs-lg-20")}>統一編號・77776666</span>
            <span className={clsx("fs-14 fs-lg-20")}>
              Copyright © 2025 毛適家. All Rights Reserved
            </span>
          </div>
        </section>
      </footer>
    </>
  );
}
