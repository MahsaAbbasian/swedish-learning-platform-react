import React from 'react';
import StoryTemplate from '../StoryTemplate';

function Story3() {
  const storyTitle = "Mystery i Lägenhet 13: Säsong 1, Kapitel 3";
  const chapterTitle = "Kapitel 3: En Märklig Upptäckt";
  const storyContent = [
    "Senare den dagen, medan de utforskade lägenheten, hittade de en dold dörr i hörnet av vardagsrummet. Den var liten, nästan omöjlig att upptäcka.",
    "'Ska vi öppna den?' frågade Elias.",
    "'Självklart!' svarade Johan, nyfikenheten tog överhand.",
    "Bakom dörren fann de ett litet, dammigt och mörkt rum. Mitt i rummet stod en gammal kista.",
    "Johan öppnade den försiktigt och avslöjade en hög med gamla brev, fotografier och några småsaker från vad som verkade vara 1960-talet.",
    "'Vad är det här?' sade Elias och plockade upp ett av breven.",
    "När de läste breven upptäckte de en historia om en familj som en gång bott i lägenheten. De hade flyttat in med glädje, men snart börjat uppleva konstiga händelser—saker som rörde sig av sig själva, konstiga ljud på natten, och föremål som försvann.",
    "Det sista brevet antydde att familjen lämnat hastigt, men förklarade inte varför."
  ];

  const flashcards = [
    { word: "utforskade", meaning: "explored / بررسی کردند / استكشاف" },
    { word: "hittade", meaning: "found / پیدا کردند / وجدوا" },
    { word: "dörr", meaning: "door / در / باب" },
    { word: "liten", meaning: "small / کوچک / صغير" },
    { word: "upptäcka", meaning: "discover / کشف کردن / اكتشاف" },
    { word: "öppna", meaning: "open / باز کردن / فتح" }
  ];

  const quizQuestions = [
    {
      text: "Vad fann Johan och Elias bakom den dolda dörren?",
      options: [
        { value: "a", label: "a) Ett stort rum" },
        { value: "b", label: "b) Ett litet, dammigt rum" },
        { value: "c", label: "c) En trädgård" },
        { value: "d", label: "d) Ett kök" }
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

export default Story3;
