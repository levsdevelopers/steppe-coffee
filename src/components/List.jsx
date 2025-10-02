import { CheckSquare } from "lucide-react";

export default function List() {
  return (
    <ul className="list">
      <li className="list-item">
        <p className="list_title">
          Проведен сравнительный анализ прямых и косвенных конкурентов.
        </p>

        {/* <p>
          <CheckSquare style={{ marginRight: "5px" }} size={25} color="black" />
          Прямые конкуренты: локальные кофейни с авторским кофе и атмосферой.
          <br />
          <CheckSquare
            style={{ marginRight: "5px" }}
            size={25}
            color="black"
          />{" "}
          Косвенные конкуренты: сетевые кофейни, рестораны с кофейным меню,
          коворкинги.
        </p> */}
        <p className="list_text">
          У конкурентов сильные стороны — узнаваемость, ассортимент и
          доступность, но им не хватает уникального позиционирования и
          коммьюнити. Это открывает для Steppe Coffee возможность выделиться за
          счёт собственной идентичности и интеграции кофе с культурными и
          креативными практиками.
        </p>
      </li>

      <li className="list-item">
        <p className="list_title">
          В ходе анализа целевой аудитории были выделены основные сегменты
          посетителей:
        </p>

        <p>
          <CheckSquare
            className="checkIcon"
            style={{ marginRight: "5px" }}
            size={25}
            color="black"
          />
          Ценящие удобное пространство для работы и встреч. <br />
          <CheckSquare
            className="checkIcon"
            style={{ marginRight: "5px" }}
            size={25}
            color="black"
          />
          Студенты и творческая молодежь, ищущие атмосферу для вдохновения и
          общения. <br />
          <CheckSquare
            className="checkIcon"
            style={{ marginRight: "5px" }}
            size={25}
            color="black"
          />{" "}
          Городские жители среднего возраста, рассматривающие кофейню как
          комфортное место для отдыха и качественного кофе.
        </p>
      </li>

      <li className="list-item">
        <p className="list_title">
          Для бренда Steppe Coffee разработан tone of voice, отражающий ценности
          и характер заведения:
        </p>
        {/* <p>
          <CheckSquare style={{ marginRight: "5px" }} size={25} color="black" />
          Дружелюбный и вдохновляющий – создаёт ощущение открытости и поддержки.
          <br />
          <CheckSquare style={{ marginRight: "5px" }} size={25} color="black" />
          Неформальный, живой стиль – помогает общаться с аудиторией на одном
          языке. <br />
          <CheckSquare style={{ marginRight: "5px" }} size={25} color="black" />
          Современный, но с локальными акцентами – сохраняет близость к культуре
          и идентичности города.
        </p> */}
        <p className="list_text">
          Создан маскот — сайгак, символ степной природы, оригинальности и
          лёгкости Steppe Coffee. Он усиливает узнаваемость бренда, формирует
          эмоциональную связь с гостями и добавляет уникальности коммуникациям.
        </p>
      </li>
    </ul>
  );
}
