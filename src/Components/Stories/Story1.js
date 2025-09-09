// File: src/Components/Stories/Story1.js
import React, { useState } from 'react';
import './Story1.css';
// Use your real image under src/assets/img/story1/
import heroImg from '../../assets/img/story1/johan_and_elias.png';


// Optional: drop your Quizlet set URL here to show a button
const QUIZLET_SET_URL = '';


// Local flashcards for quick review (click to reveal translations)
const FLASHCARDS = [
{ sv: 'tagit', en: 'taken', fa: 'گرفته', ar: 'أخذ' },
{ sv: 'tre år', en: 'three years', fa: 'سه سال', ar: 'ثلاث سنوات' },
{ sv: 'lägenhet', en: 'apartment', fa: 'آپارتمان', ar: 'شقة' },
{ sv: 'stadsdel', en: 'district', fa: 'منطقه شهری', ar: 'حيّ' },
{ sv: 'otaliga', en: 'countless', fa: 'بی‌شمار', ar: 'لا حصر لها' },
{ sv: 'osäker', en: 'uncertain', fa: 'نامطمئن', ar: 'غير متأكد' },
{ sv: 'upptäckt', en: 'discovery', fa: 'کشف', ar: 'اكتشاف' },
{ sv: 'börja om', en: 'start over', fa: 'از نو شروع کردن', ar: 'البدء من جديد' },
];


export default function Story1() {
const [open, setOpen] = useState(() => FLASHCARDS.map(() => false));
const toggle = (i) => setOpen((prev) => Object.assign([...prev], { [i]: !prev[i] }));


return (
<main className="story1">
<header className="story1__header">
<h1>Mystery i Lägenhet 13: Säsong 1, Kapitel 1</h1>
<div className="story1__subhead">
<h2>Kapitel 1: Sökandet och Upptäckten</h2>
<img
className="story1__hero"
src={heroImg}
alt="Johan och Elias står vid dörren till lägenhet 13 och håller ett papper"
width="800"
height="800"
/>
</div>
<p>
Det hade tagit mer än <strong>tre år</strong> för Johan och Elias att hitta den perfekta
lägenheten. De hade <strong>letat genom många stadsdelar</strong> och tittat på
<strong> otaliga</strong> platser, men ingen av dem kändes rätt. Johan hade ofta
<strong> tänkt</strong>: ”Ska vi åka hem igen och börja om från början?” Men varje gång var det något som höll dem kvar.
</p>
</header>


<section className="story1__flashcards" aria-label="Snabba flashcards">
<h3>Snabb repetition</h3>
<div className="flashgrid">
{FLASHCARDS.map((c, i) => (
<button
key={i}
type="button"
className={`card ${open[i] ? 'open' : ''}`}
onClick={() => toggle(i)}
aria-pressed={open[i]}
>
<span className="sv">{c.sv}</span>
<span className="tr">
{c.en} {c.fa ? ` / ${c.fa}` : ''} {c.ar ? ` / ${c.ar}` : ''}
</span>
</button>
))}
</div>
<p className="hint">Klicka på ett kort för att visa översättningar.</p>
{QUIZLET_SET_URL && (
<p>
<a className="btn" href={QUIZLET_SET_URL} target="_blank" rel="noreferrer">
Öppna hela ordlistan på Quizlet ↗
</a>
</p>
)}
</section>


{/* Keep your existing quiz section below if you already have one */}
</main>
);
}