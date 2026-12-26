"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./HeroSection.module.css";

const mainFoodItems = [
  {
    name: "Red Rose Falooda",
    image: "/home/hero/dessert-1.webp",
    element: "/home/hero/rose.png",
  },
  {
    name: "Cookies & Cream Thickshake",
    image: "/home/hero/dessert-2.webp",
    element: "/home/hero/oreo.png",
  },
  {
    name: "Chocolate Chips Coco",
    image: "/home/hero/dessert-3.webp",
    element: "/home/hero/choco.png",
  },
  {
    name: "Badam Shake",
    image: "/home/hero/dessert-4.webp",
    element: "/home/hero/almonds.png",
  },
  {
    name: "Mango Smoothie",
    image: "/home/hero/dessert-5.webp",
    element: "/home/hero/mango.png",
  },
];

/*
const desserts = [
  {
    id: 1,
    name: "Red Rose Falooda",
    description: "Enjoy the refreshing taste of Red Rose Falooda, a delightful blend of rose flavour and classic falooda goodness, perfect for satisfying your sweet cravings.",
    image: "/home/hero/dessert-1.webp",
    elements: [
      { name: "Rose syrup", image: "/home/hero/syrup.webp" },
      { name: "Falooda sev", image: "/home/hero/vsev.webp" },
      { name: "Fresh cream", image: "/home/hero/cream.webp" },
    ],
  },
  {
    id: 2,
    name: "Cookies & Cream Thickshake",
    description: "A creamy blend of cookies and smooth cream, our Cookies & Cream Thickshake is a delicious treat for every dessert lover.",
    image: "/home/hero/dessert-2.webp",
    elements: [
      { name: "Chocolate cookies", image: "/home/hero/crumble.webp" },
      { name: "Creamy milk", image: "/home/hero/milk.webp" },
      { name: "Fresh cream", image: "/home/hero/cream.webp" },
    ],
  },
  {
    id: 3,
    name: "Chocolate Chips Coco",
    description: "A chocolate lover's delight, Chocolate Chips Coco combines rich chocolate flavour with crunchy chocolate chips for a delicious dessert experience.",
    image: "/home/hero/dessert-3.webp",
    elements: [
      { name: "Chocolate chips", image: "/home/hero/chips.webp" },
      { name: "Cocoa", image: "/home/hero/cocop.webp" },
      { name: "Creamy milk", image: "/home/hero/milk.webp" },
    ],
  },
  {
    id: 4,
    name: "Badam Shake",
    description: "Enjoy the classic goodness of Badam Shake, a delicious and creamy almond-flavoured drink perfect for every occasion.",
    image: "/home/hero/dessert-4.webp",
    elements: [
      { name: "Almonds", image: "/home/hero/alamonds.webp" },
      { name: "Creamy milk", image: "/home/hero/milk.webp" },
      { name: "Fresh cream", image: "/home/hero/cream.webp" },
    ],
  },
  {
    id: 5,
    name: "Mango Smoothie",
    description: "Hello, sunshine in a glass! A fruity, velvety mango delight bursting with tropical sweetness.",
    image: "/home/hero/dessert-5.webp",
    elements: [
      { name: "Mango", image: "/home/hero/mangos.webp" },
      { name: "Creamy milk", image: "/home/hero/milk.webp" },
      { name: "Fresh cream", image: "/home/hero/cream.webp" },
    ],
  },
];

const backgrounds = desserts.map((dessert) => `/home/hero/bg-${dessert.id}.webp`);
*/

export default function HeroSection() {
  const [foodIndex, setFoodIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setFoodIndex((current) => (current + 1) % mainFoodItems.length);
    }, 2500);

    return () => window.clearInterval(interval);
  }, []);

  /*
  const [activeIndex, setActiveIndex] = useState(0);

  // Automatically change dessert every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % desserts.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);
  */

  return (
    <section className={styles.hero}>
      {/*
      <div className={styles.heroCollection}>
        {backgrounds.map((background, index) => (
          <div
            key={background}
            className={`${styles.heroBackground} ${
              activeIndex === index ? styles.heroBackgroundActive : ""
            }`}
            style={{
              backgroundImage: `url("${background}")`,
            }}
            aria-hidden="true"
          />
        ))}

        {desserts.map((dessert, index) => {
          const isActive = activeIndex === index;

          return (
            <article
              key={dessert.id}
              className={`${styles.dessertHero} ${
                isActive ? styles.dessertHeroActive : ""
              }`}
              data-dessert-id={dessert.id}
              aria-hidden={!isActive}
            >
              <div className={styles.heroCopy}>
                <h1>{dessert.name}</h1>
                <p>{dessert.description}</p>
              </div>

              <div className={styles.heroProduct}>
                <div className={styles.productGlow} />

                <img
                  src={dessert.image}
                  alt={dessert.name}
                  className={styles.dessertImage}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>

              <ul className={styles.heroElements} aria-label={`${dessert.name} elements`}>
                {dessert.elements.map((element) => (
                  <li className={styles.heroElement} key={element.name}>
                    <span className={styles.heroElementImage}>
                      <img src={element.image} alt="" />
                    </span>
                    <span className={styles.heroElementName}>{element.name}</span>
                  </li>
                ))}
              </ul>

            </article>
          );
        })}

      </div>
      */}
      <div className={styles.mainFoodElements} aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <span className={styles.mainFoodElement} key={index}>
            <Image
              src={mainFoodItems[foodIndex].element}
              alt=""
              fill
              sizes="(max-width: 700px) 20vw, 14vw"
            />
          </span>
        ))}
      </div>
      <div className={styles.mainFoodSlider} aria-label="Featured desserts">
        {mainFoodItems.map((item, index) => (
          <span
            className={styles.mainFoodFrame}
            key={item.image}
            aria-hidden={foodIndex !== index}
          >
            <Image
              className={`${styles.mainFoodItem} ${foodIndex === index ? styles.mainFoodItemActive : ""}`}
              src={item.image}
              alt={item.name}
              fill
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              sizes="(max-width: 700px) 84vw, 48vw"
            />
          </span>
        ))}
      </div>
    </section>
  );
}
