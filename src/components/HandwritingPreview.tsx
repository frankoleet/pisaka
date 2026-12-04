"use client";

import { useEffect, useRef, useState } from "react";
import localFont from "next/font/local";
import { handwritingStyles, type HandwritingId } from "@/lib/handwriting";
import { formatSom } from "@/lib/pricing";
import Icon from "./Icon";
import "./HandwritingPreview.css";

const neatFont = localFont({ src: "../app/fonts/handwriting/BadScript-Regular.ttf", display: "swap", weight: "400", preload: false });
const flowingFont = localFont({ src: "../app/fonts/handwriting/Caveat.ttf", display: "swap", weight: "400 700", preload: false });
const compactFont = localFont({ src: "../app/fonts/handwriting/Neucha.ttf", display: "swap", weight: "400", preload: false });
const slantedFont = localFont({ src: "../app/fonts/handwriting/MarckScript-Regular.ttf", display: "swap", weight: "400", preload: false });

const fonts = { neat: neatFont, flowing: flowingFont, compact: compactFont, slanted: slantedFont };
const exampleTopic = "История Кыргызстана";
const topicLimit = 120;

function Paper({ topic, handwriting }: { topic: string; handwriting: HandwritingId }) {
  return (
    <span className={`handwriting-paper ${fonts[handwriting].className}`} data-handwriting={handwriting} data-topic-size={topic.length > 85 ? "long" : topic.length > 40 ? "medium" : "short"}>
      <span className="handwriting-paper-content">
        <span className="handwriting-paper-eyebrow">Самостоятельная работа</span>
        <span className="handwriting-paper-title">{topic}</span>
        <span className="handwriting-paper-introduction">Введение</span>
        <span className="handwriting-paper-text">Изучение темы начинается с основных понятий. За каждым из них — своя история и связь с повседневной жизнью.</span>
        {topic.length <= 85 && <span className="handwriting-paper-text">Цель работы — понять эти связи и рассмотреть их на конкретных примерах.</span>}
        <span className="handwriting-paper-number">1</span>
      </span>
    </span>
  );
}

export default function HandwritingPreview({ pricePerSheet }: { pricePerSheet: number }) {
  const [topic, setTopic] = useState("");
  const [handwriting, setHandwriting] = useState<HandwritingId>("neat");
  const [expanded, setExpanded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const displayTopic = topic.trim().replace(/\s+/g, " ") || exampleTopic;
  const selectedStyle = handwritingStyles.find(style => style.id === handwriting)!;

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [expanded]);

  function openPreview() {
    dialogRef.current?.showModal();
    setExpanded(true);
  }

  return (
    <section id="handwriting" className={`section handwriting-section`} aria-labelledby="handwriting-title">
      <div className="handwriting-heading">
        <h2 id="handwriting-title">Как будет выглядеть<br className="handwriting-heading-break" /> ваша работа?</h2>
        <p className="handwriting-description">Введите тему и выберите почерк, чтобы увидеть пример оформления на А4.</p>
      </div>

      <form className="handwriting-layout" action="/order" method="get">
        <div className="handwriting-controls">
          <div className="handwriting-topic-field">
            <label htmlFor="preview-topic">Ваша тема</label>
            <input
              id="preview-topic"
              name="topic"
              type="text"
              value={topic}
              onChange={event => setTopic(event.target.value)}
              placeholder={`Например, ${exampleTopic.toLowerCase()}`}
              maxLength={topicLimit}
            />
          </div>

          <fieldset className="handwriting-handwriting-field">
            <legend>Выберите почерк</legend>
            <div className="handwriting-choices">
              {handwritingStyles.map(style => (
                <div className="handwriting-choice" key={style.id}>
                  <input
                    className="handwriting-radio"
                    id={`handwriting-${style.id}`}
                    type="radio"
                    name="handwriting"
                    value={style.id}
                    checked={handwriting === style.id}
                    onChange={() => setHandwriting(style.id)}
                  />
                  <label className="handwriting-choice-label" htmlFor={`handwriting-${style.id}`}>
                    <span className="handwriting-choice-check" aria-hidden="true"><Icon name="check" /></span>
                    <span className={`handwriting-choice-sample ${fonts[style.id].className}`} aria-hidden="true">Ваша тема</span>
                    <span className="handwriting-choice-name">{style.label}</span>
                    <span className="handwriting-choice-description">{style.description}</span>
                  </label>
                </div>
              ))}
            </div>
          </fieldset>
        </div>

        <figure className="handwriting-preview" aria-label="Пример оформления работы">
          <div className="handwriting-desk">
            <button
              className="handwriting-paper-button"
              type="button"
              onClick={openPreview}
              aria-label={`Увеличить предпросмотр. Тема: ${displayTopic}. Почерк: ${selectedStyle.label}.`}
              aria-haspopup="dialog"
            >
              <span aria-hidden="true"><Paper topic={displayTopic} handwriting={handwriting} /></span>
              <span className="handwriting-zoom-badge"><Icon name="zoom" /> Увеличить</span>
            </button>
          </div>
        </figure>

        <div className="handwriting-actions">
          <div className="handwriting-action-row">
            <button type="submit" className={`button handwriting-submit`}>Рассчитать стоимость</button>
            <span className="handwriting-price">{formatSom(pricePerSheet)}<span>за лист А4</span></span>
          </div>
        </div>
      </form>

      <dialog
        ref={dialogRef}
        className="handwriting-dialog"
        aria-labelledby="handwriting-dialog-title"
        onClose={() => setExpanded(false)}
        onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}
      >
        <div className="handwriting-dialog-content">
          <div className="handwriting-dialog-header">
            <h3 id="handwriting-dialog-title">Ваш лист А4</h3>
            <button type="button" onClick={() => dialogRef.current?.close()} className="handwriting-close">Закрыть <span aria-hidden="true">×</span></button>
          </div>
          <Paper topic={displayTopic} handwriting={handwriting} />
        </div>
      </dialog>
    </section>
  );
}
