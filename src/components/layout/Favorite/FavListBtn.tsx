"use client";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";

import { ListHeartIcon } from "@phosphor-icons/react";
import { useAppSelector } from "@/customHook/useReduxHooks";
import { selectFavIds } from "@/slices/favSlice";
import { productClientRequest } from "@/lib/requests/productClientRequest";
import { Product } from "@/types";
import Image from "next/image";
import Link from "next/link";

export default function FavListBtn() {
  const [show, setShow] = useState(false);

  const handleModalShow = () => setShow(true);

  const handleModalHide = () => setShow(false);

  const favIds = useAppSelector(selectFavIds);

  const [favData, setFavData] = useState<Product[]>([]);

  useEffect(() => {
    const getFav = async () => {
      try {
        const favData = await productClientRequest.getByIds(favIds);
        setFavData(favData);
      } catch (error) {
        console.log(error);
      }
    };
    getFav();
  }, [favIds]);

  console.log(favData);

  return (
    <>
      <button
        type="button"
        className={clsx(
          "position-fixed",
          "rounded-circle p-8",
          "end-0 bottom-0 z-3",
          "translate-middle",
          "bg-sd-4",
          "btn hover-bg-pm2",
        )}
        onClick={handleModalShow}
      >
        <ListHeartIcon weight="bold" size={32} className="text-pm-5" />
      </button>

      <Modal show={show} onHide={handleModalHide}>
        <Modal.Header>
          <Modal.Title>願望清單</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <section className="py-4">
            <div className="row gy-8">
              {favData.map((fav) => {
                return (
                  <div key={fav.id} className="col-12">
                    <div
                      className={clsx(
                        "row gy-3",
                        "position-relative",
                        "hover-bg-sd2",
                        "rounded-3 py-12",
                      )}
                    >
                      <div className="col-3">
                        <div
                          className={clsx(
                            "position-relative",
                            "ratio ratio-1x1",
                          )}
                        >
                          {fav.main_image && (
                            <Image
                              src={fav.main_image}
                              alt={fav.title}
                              fill
                              className="object-fit-cover"
                            ></Image>
                          )}
                        </div>
                      </div>
                      <div className="col-9">
                        <Link
                          href={`productdetail/${fav.id}`}
                          className={clsx(
                            "stretched-link",
                            "fs-12 fs-md-16 fw-bold",
                            "text-truncate",
                          )}
                        >
                          {fav.title}
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
          <button
            type="button"
            onClick={handleModalHide}
            className={clsx("btn btn-main", "w-100")}
          >
            close
          </button>
        </Modal.Body>
      </Modal>
    </>
  );
}
