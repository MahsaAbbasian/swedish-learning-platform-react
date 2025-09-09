import React from 'react';
import StoryTemplate from '../StoryTemplate';

function Story5() {
  const storyTitle = "Mystery i Lägenhet 13: Säsong 1, Kapitel 5";
  const chapterTitle = "Kapitel 5: Säsongens Final—Sanning eller Myt?";
  const storyContent = [
    "Johan och Elias satt i köket och stirrade på nyckeln. De hade hittat en ledtråd, men var inte säkra på vad de skulle göra härnäst.",
    "'Vi måste gå till botten med detta,' sade Elias. 'Jag kan inte låta det vara.'",
    "De gick ner till källaren igen och följde spåren efter den mystiska familjen som en gång bodde där. Det var tyst, för tyst. De kände obehag, som om något inte stämde.",
    "Plötsligt hörde de ett ljud. Dörren till källaren, som de hade lämnat öppen, slog igen med en smäll. De ryckte till och stirrade på varandra.",
    "'Låt oss öppna lådan med den nyckeln vi hittade,' sade Johan.",
    "De fann en liten metalllåda gömd bakom några gamla rör. Nyckeln passade perfekt i låset. När de öppnade den fann de en gammal bok, med sidorna täckta av anteckningar. På första sidan stod: 'Till nästa som bor här.'",
    "'Det här kan förklara allt,' sade Elias. De började läsa boken och insåg att den mystiska familjen var forskare som hade studerat huset eftersom det var känt för märkliga händelser.",
    "Johan bläddrade till sista sidan. Där stod det: 'Om du läser detta, har du kanske upptäckt vad vi aldrig gjorde. Var försiktig. Denna plats håller på att vakna upp.'"
  ];

  const flashcards = [
    { word: "köket", meaning: "kitchen / آشپزخانه / مطبخ" },
    { word: "ledtråd", meaning: "clue / سرنخ / دليل" },
    { word: "säker", meaning: "sure / مطمئن / متأكد" },
    { word: "källaren", meaning: "basement / زیرزمین / القبو" },
    { word: "metalllåda", meaning: "metal box / جعبه فلزی / صندوق معدني" },
    { word: "boken", meaning: "book / کتاب / كتاب" }
  ];

  const quizQuestions = [
    {
      text: "Vad fann Johan och Elias i metalllådan?",
      options: [
        { value: "a", label: "a) En nyckel" },
        { value: "b", label: "b) En bok med anteckningar" },
        { value: "c", label: "c) En gammal karta" },
        { value: "d", label: "d) Ett brev" }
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

export default Story5;
