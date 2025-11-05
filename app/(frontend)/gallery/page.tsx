"use client";
import Image, { StaticImageData } from "next/image";
import React, { useEffect, useState } from "react";
import av1 from "@/public/av1.jpg";
import av2 from "@/public/av2.jpg";
import av3 from "@/public/av3.jpg";
import av4 from "@/public/av4.jpg";
import av5 from "@/public/av5.jpg";
import av6 from "@/public/av6.jpg";
import av7 from "@/public/av7.jpg";
import av8 from "@/public/av8.jpg";
import av9 from "@/public/av9.jpg";

const images = [av1, av2, av3, av4, av5, av6, av7, av8, av9, av9, av9, av1];

type Gallery = {
  first: StaticImageData[];
  second: StaticImageData[];
  third: StaticImageData[];
};

const Gallery = () => {
  const [gallery, setGallery] = useState<Gallery>({
    first: [],
    second: [],
    third: [],
  });

  function abc() {
    const first: StaticImageData[] = [];
    const second: StaticImageData[] = [];
    const third: StaticImageData[] = [];

    images.forEach((img, i) => {
      if (i % 3 === 0) {
        first.push(img);
      } else if (i % 3 === 1) {
        second.push(img);
      } else {
        third.push(img);
      }
    });
    setGallery({
      first: first,
      second: second,
      third: third,
    });
  }

  useEffect(() => {
    abc();
  }, []);

  return (
    <>
      <div>
        <h3 className="xl:text-4xl md:text-2xl text-lg mb-5">All Photos</h3>
        <div>
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col gap-4">
              {gallery.first.map((img, i) => (
                <div key={i} className="rounded-xl overflow-hidden group">
                  <Image
                    src={img}
                    alt="..."
                    title="..."
                    fetchPriority="low"
                    priority
                    className="group-hover:scale-105 transition-transform"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              {gallery.second.map((img, i) => (
                <div key={i} className="rounded-xl overflow-hidden group">
                  <Image
                    src={img}
                    alt="..."
                    title="..."
                    fetchPriority="low"
                    priority
                    className="group-hover:scale-105 transition-transform"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              {gallery.third.map((img, i) => (
                <div key={i} className="rounded-xl overflow-hidden group">
                  <Image
                    src={img}
                    alt="..."
                    title="..."
                    fetchPriority="low"
                    priority
                    className="group-hover:scale-105 transition-transform"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Gallery;
