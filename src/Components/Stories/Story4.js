import React from 'react';
import StoryTemplate from '../StoryTemplate';

function Story4() {
  const storyTitle = "Mystery i Lägenhet 13: Säsong 1, Kapitel 4";
  const chapterTitle = "Kapitel 4: Löser Mysteriet";
  const storyContent = [
    "'Kanske var det det som fru Ulla pratade om,' sade Elias. 'Familjen måste ha lämnat i all hast.'",
    "'Ja, men varför?' undrade Johan, förvirrad.",
    "Just då hördes ett högt dunk från det dolda rummet. Båda hoppade till.",
    "Elias gick försiktigt fram och såg att en bok hade ramlat från hyllan. Men när han plockade upp den, märkte han en nyckel gömd mellan sidorna.",
    "'Titta på det här,' sade han och visade Johan nyckeln.",
    "'Vart tror du att den leder?' funderade Johan högt.",
    "De letade runt i det lilla dolda rummet och sökte efter en ledtråd om vad nyckeln kunde öppna.",
    "Till slut märkte de en liten låda gömd bakom den gamla kistan. Nyckeln passade perfekt.",
    "Inuti lådan fann de ett brev adresserat till 'framtida hyresgäster.' Brevet förklarade att lägenheten var säker, men att det fanns en gammal vidskepelse om kakor. Om en kaka levererades av en granne, måste den ätas helt för att undvika otur."
  ];

  const flashcards = [
    { word: "Ulla", meaning: "Proper Name / نام / الاسم" },
    { word: "sade", meaning: "said / گفت / قال" },
    { word: "lämnat", meaning: "left / ترک کردند / غادروا" },
    { word: "undrade", meaning: "wondered / تعجب کرد / تساءل" },
    { word: "nyckel", meaning: "key / کلید / مفتاح" },
    { word: "låda", meaning: "box / جعبه / صندوق" }
  ];

  const quizQuestions = [
    {
      text: "Vad hittade Elias gömd mellan sidorna i boken?",
      options: [
        { value: "a", label: "a) En nyckel" },
        { value: "b", label: "b) Ett brev" },
        { value: "c", label: "c) Ett gammalt foto" },
        { value: "d", label: "d) En karta" }
      ]
    }
  ];

  return (
    <StoryTemplate
      storyTitle={storyTitle}
      chapterTitle={chapterTitle}
      storyContent={storyContent}
      flashcards={flashcards}
      quizQuestions={quizQuestions}
    />
  );
}

export default Story4;
