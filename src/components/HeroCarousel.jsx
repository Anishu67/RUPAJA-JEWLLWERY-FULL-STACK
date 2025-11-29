import React from "react";

// Swiper core + required modules
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

// Swiper CSS
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

export default function HeroCarousel() {
  const slides = [
    { img: '/images/mainphoto.jpg', caption: 'Bridal Kundan Collections' },
    { img: '/images/mainphoto.jpg', caption: 'Timeless Polki Sets' },
    { img: '/images/mainphoto.jpg', caption: 'Royal Temple Jewellery' }
  ];

  return (
    <Swiper
      modules={[Autoplay, EffectFade, Pagination]}
      slidesPerView={1}
      effect="fade"
      loop
      autoplay={{ delay: 3500, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      className="rounded-xl"
    >
      {slides.map((s, i) => (
        <SwiperSlide key={i}>
          <div className="h-[420px] md:h-[520px] flex items-center hero-gradient">
            <div className="container container-max mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-serifEleg text-rupajaMaroon">
                  {s.caption}
                </h2>
                <p className="mt-4 text-gray-600">
                  Exquisite handcrafted pieces curated for your special moments.
                </p>
              </div>
              <div className="flex justify-center">
                <img
                  src={s.img}
                  alt=""
                  className="rounded-xl shadow-soft-lg object-cover h-96 w-full"
                />
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
