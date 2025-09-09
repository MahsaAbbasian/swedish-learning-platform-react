import React from 'react';
import StoryTemplate from '../StoryTemplate';

function Story2() {
  const storyTitle = "Mystery i Lägenhet 13: Säsong 1, Kapitel 2";
  const chapterTitle = "Kapitel 2: Märkliga Saker Börjar Hända";
  const storyContent = [
    "Nästa morgon vaknade de tidigt. 'God morgon,' hälsade Elias till sin bror, Johan.",
    "'Idag är det torsdag, och i morgon är det fredag—tack och lov för helgen.'",
    "Johan nickade medan han hällde upp kaffe. 'Låt oss klara av idag, så har vi hela helgen att äntligen koppla av.'",
    "Just när de var på väg att lämna lägenheten för en promenad, hörde de en hög knackning på dörren.",
    "De bytte förvirrade blickar innan Johan långsamt öppnade dörren.",
    "Där stod en äldre kvinna med en kaka i händerna. 'Välkomna till huset!' sade hon vänligt. 'Jag är Ulla från våningen under.'",
    "Elias lutade sig närmare Johan, hans bror, och viskade, 'Är det här normalt?'"
  ];

  const flashcards = [
    { word: "bror", meaning: "brother / برادر / أخ" },
    { word: "torsdag", meaning: "Thursday / پنجشنبه / الخميس" },
    { word: "fredag", meaning: "Friday / جمعه / الجمعة" },
    { word: "vaknade", meaning: "woke up / بیدار شد / استيقظ" },
    { word: "tidigt", meaning: "early / زود / مبكرًا" }
  ];

  const quizQuestions = [
    {
      text: "Vad sa Elias till sin bror på morgonen?",
      options: [
        { value: "a", label: "a) 'God morgon, Johan.'" },
        { value: "b", label: "b) 'Hur mår du, Johan?'" },
        { value: "c", label: "c) 'Ska vi äta frukost?'" },
        { value: "d", label: "d) 'Vi borde åka hem.'" }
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

export default Story2;
