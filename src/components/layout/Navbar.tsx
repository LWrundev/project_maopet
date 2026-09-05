"use client";
import clsx from "clsx";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import {
  ShoppingCartIcon,
  MagnifyingGlassIcon,
  ListIcon,
  XIcon,
} from "@phosphor-icons/react";
import HoverDropdown from "../dropdown/HoverDropdown";
import CartPreview from "./CartPreview";
export default function Navbar() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsClient(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const [navOpen, setNavOpen] = useState(false);

  const navToggle = () => {
    setNavOpen(!navOpen);
  };

  return (
    <>
      <nav
        className={clsx(
          "navbar",
          "navbar-expand-lg",
          "bg-pm-3",
          "rounded-4",
          "rounded-top-0",
          "px-lg-80",
          "py-12",
        )}
      >
        <div className="container-fluid">
          <Link href="/">
            <Image
              src="/images/icon/Logo-petshop.svg"
              alt="logo"
              width={147}
              height={40}
              priority
            />
          </Link>
          {/*toggle*/}
          <div className="d-flex d-lg-none">
            {isClient && (
              <>
                {/* <button type="button" className="btn nav-icon">
                </button> */}
                <Link href="/cart" className="btn nav-icon">
                  <ShoppingCartIcon className="fs-24" />
                </Link>
                <button
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#navbarNav"
                  aria-controls="navbarNav"
                  aria-expanded={navOpen}
                  aria-label="Toggle navigation"
                  onClick={navToggle}
                  className="btn nav-icon"
                >
                  {!navOpen ? (
                    <ListIcon className="fs-24" />
                  ) : (
                    <XIcon className="fs-24" />
                  )}
                </button>
              </>
            )}
          </div>
          <div
            className={clsx(
              "navbar-collapse collapse",
              "justify-content-around",
              "gap-lg-4 gap-xl-40 gap-40",
              "pt-lg-0 pt-12",
            )}
            id="navbarNav"
          >
            <div
              className={clsx(
                "d-flex flex-fill align-items-center",
                "rounded-pill bg-sd-1",
                "p-lg-12 mb-lg-0 mb-24 p-8",
              )}
            >
              {isClient && <MagnifyingGlassIcon size={32} className="me-12" />}
              <form action="" className="">
                <input
                  type="search"
                  name="search"
                  id="search"
                  className="form-control bg-sd-1 border-0"
                />
              </form>
            </div>
            <ul
              className={clsx(
                "navbar-nav",
                "mb-lg-0 mb-40",
                "gap-lg-4 gap-xl-16 gap-20",
              )}
            >
              <li className="nav-item">
                <Link
                  href="/productlist"
                  className="nav-link p-lg-0 fs-20 text-center"
                >
                  商品分類
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/productlist"
                  className="nav-link p-lg-0 fs-20 text-center"
                >
                  商品分類
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/productlist"
                  className="nav-link p-lg-0 fs-20 text-center"
                >
                  商品分類
                </Link>
              </li>
            </ul>
            <div
              className={clsx(
                "d-flex align-items-center",
                "gap-lg-24 gap-xl-48 gap-48",
              )}
            >
              <HoverDropdown
                title={<ShoppingCartIcon className="fs-24" />}
                link={"/cart"}
                titleStyle="btn nav-icon d-none d-lg-block"
                style="d-none d-lg-block"
              >
                <CartPreview></CartPreview>
              </HoverDropdown>
              {/* <div
                className={clsx(
                  "d-flex flex-column flex-lg-row",
                  "align-items-center",
                  "w-lg-auto w-100",
                )}
              >
                <div
                  className={clsx(
                    "d-none d-lg-flex align-items-center",
                    "bg-pm-2 rounded-pill",
                    "me-12 p-4",
                  )}
                >
                  <div
                    className="bg-sd-4 rounded-circle me-8"
                    style={{ height: "40px", width: "40px" }}
                  >
                    45
                  </div>
                  <span className="pe-8">Qweeq</span>
                </div>
                <button
                  className={clsx(
                    "fs-20 fw-bold",
                    "btn btn-pm-4",
                    "rounded-pill",
                    "w-lg-auto w-100",
                    "px-lg-16 py-xl-12 px-xl-20",
                  )}
                >
                  登出
                </button>
              </div> */}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
