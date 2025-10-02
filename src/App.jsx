import React, { useRef } from "react";
import "./App.css";
import Buttons from "./components/Buttons";
import WebCard from "./components/WebCard";
import Card from "./components/Card";
import List from "./components/List";
import SliderWeb from "./components/SliderWeb";
import ImageSaigak from "./img/saygak-1 2.png";
import InstImagae from "./img/inst 1.svg";
import TiktokImage from "./img/tiktok 1.svg";
import LinkedInImage from "./img/linkedin 1.svg";
import ThreadsImage from "./img/threads 1.svg";
import PosterImage from "./img/poster1.svg";
import PosterSecondImage from "./img/poster2.svg";
import PosterThirdImage from "./img/poster3.svg";
import CupImage from "./img/Cup.svg";
import { CheckSquare, Monitor, Shirt, Settings, Palette } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion, animate } from "framer-motion";

import Saigak1 from "./img/slider_saigak/1.svg";
import Saigak2 from "./img/slider_saigak/2.svg";
import Saigak3 from "./img/slider_saigak/3.svg";
import Saigak4 from "./img/slider_saigak/4.svg";
import Saigak5 from "./img/slider_saigak/5.svg";

import Menu from "./img/slider_saigak/menu.svg";
import Menu2 from "./img/slider_saigak/menu2.svg";

import ReklamaImage from "./img/slider_saigak/reklama1.svg";
import Reklama2Image from "./img/slider_saigak/reklama2.svg";

import DesignImage from "./img/slider_saigak/designImg.svg";

import UniformImg from "./img/slider_saigak/uniform.svg";
import UniformImg2 from "./img/slider_saigak/uniform2.svg";

import Vector from "./img/Vector.svg";

function App() {
  const refSocial = useRef(null);
  const refDesign = useRef(null);
  const refWeb = useRef(null);
  const scrollToRef = (ref) => {
    if (!ref.current) return;
    const top = ref.current.getBoundingClientRect().top + window.scrollY;
    animate(window.scrollY, top, {
      duration: 1,
      onUpdate(value) {
        window.scrollTo(0, value);
      },
    });
  };

  const socialFocus = () => scrollToRef(refSocial);
  const designFocus = () => scrollToRef(refDesign);
  const webFocus = () => scrollToRef(refWeb);

  const img = [
    {
      img: Saigak1,
    },
    {
      img: Saigak2,
    },
    {
      img: Saigak3,
    },
    {
      img: Saigak4,
    },
    {
      img: Saigak5,
    },
  ];

  const imgMenu = [
    {
      img: Menu,
    },
    {
      img: Menu2,
    },
  ];

  const reklama = [
    {
      img: ReklamaImage,
    },
    {
      img: Reklama2Image,
    },
  ];

  const designImgs = [
    {
      img: DesignImage,
    },
  ];

  const uniformImgs = [
    {
      img: UniformImg,
    },
    {
      img: UniformImg2,
    },
  ];

  const design_info = [
    {
      id: 1,
      title: "Гайдбук",
      text: "Персонаж-маскот, фирменные цвета, логотип, паттерны, шрифты.",
      img: img,
    },
    {
      id: 2,
      title: "Меню",
      text: "Документ для обучения новых сотрудников и стандартизации работы",
      img: imgMenu,
    },
    {
      id: 3,
      title: "Рекламные материалы",
      text: "Разработаны баннеры, лайтбоксы и брошюры.",
      img: reklama,
    },
    {
      id: 4,
      title: "Оформление в кофейне",
      text: "Этикетки, флаеры, стаканчики и мокап для уютной атмосферы.",
      img: designImgs,
    },
    {
      id: 5,
      title: "Униформа",
      text: "Фирменная одежда для бариста в стиле Steppe Coffee.",
      img: uniformImgs,
    },
  ];

  const webInfo = [
    {
      text: " Редизайн сайта — современный адаптивный дизайн с системой управления контентом.",
      icon: Monitor,
    },
    {
      text: " Фирменная униформа — создана уникальная форма для бариста, подчёркивающая стиль Steppe Coffee.",
      icon: Shirt,
    },
    {
      text: "  Админ-панель — автоматизация заполнения данных в Google Таблицах и упрощение работы с контентом.",
      icon: Settings,
    },
    {
      text: " Креативная айдентика — единый визуальный стиль, объединяющий сайт, униформу и атмосферу кофейни.",
      icon: Palette,
    },
  ];

  return (
    <div className="mainBack">
      <motion.section
        className="container button-link"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <Buttons onClick={socialFocus} label={"МАРКЕТИНГ"} />
        <Buttons onClick={designFocus} label={"ДИЗАЙН"} />
        <Buttons onClick={webFocus} label={"ВЕБ РАЗРАБОТКА"} />
      </motion.section>

      <motion.section
        className="container list-info"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <List />
      </motion.section>

      <motion.section
        className="container social"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        ref={refSocial}
      >
        <h1>СОЦИАЛЬНЫЕ СЕТИ</h1>
        <div className="social_content">
          <motion.ul
            className="social_list"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {[
              "Разработали контент-план для: Instagram, TikTok, LinkedIn и Threads — подобрали темы, форматы и визуал, чтобы каждый канал работал на узнаваемость бренда.",
              "Настроили профили и проводим съемки для социальных сетей",
              "Еженедельно отслеживаем статистику и улучшаем форматы",
            ].map((text, idx) => (
              <motion.li
                key={idx}
                className="social_item"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
              >
                <CheckSquare
                  className="icon checkIcon"
                  size={25}
                  color="black"
                />
                {text}
              </motion.li>
            ))}
          </motion.ul>

          <motion.img
            className="saigak"
            src={ImageSaigak}
            alt=""
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          />
        </div>

        <motion.figure
          className="social_image"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <img src={InstImagae} alt="" />
          <img src={TiktokImage} alt="" />
          <img src={LinkedInImage} alt="" />
          <img src={ThreadsImage} alt="" />
        </motion.figure>
      </motion.section>

      <motion.section
        className="container social"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1>Offline активности</h1>
        <div className="social_content">
          <motion.ul
            className="social_list"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {[
              "Принимаем партнерские предложения",
              "Устраиваем встречи с комьюнити",
              "Разрабатываем мероприятия",
            ].map((text, idx) => (
              <motion.li
                key={idx}
                className="social_item"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
              >
                <CheckSquare
                  className="icon checkIcon"
                  size={25}
                  color="black"
                />
                {text}
              </motion.li>
            ))}
          </motion.ul>

          <motion.img
            className="saigak2"
            src={CupImage}
            alt=""
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          />
        </div>

        <motion.figure
          className="social_image"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <img src={PosterImage} alt="" />
          <img src={PosterSecondImage} alt="" />
          <img src={PosterThirdImage} alt="" />
        </motion.figure>
      </motion.section>

      <motion.section
        className="container design"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <h1 ref={refDesign}>ДИЗАЙН</h1>

        <div className="design__box">
          {design_info.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <Card title={card.title} text={card.text} img={card.img} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="container web_dev"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <h1 ref={refWeb}>ВЕБ РАЗРАБОТКА</h1>

        <div className="web_dev_content">
          {webInfo.map((card, inx) => (
            <motion.div
              className="dev_content"
              key={inx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: inx * 0.2 }}
            >
              <WebCard text={card.text} icon={card.icon} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.div
        className="slider_box"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <SliderWeb />
      </motion.div>
    </div>
  );
}

export default App;
