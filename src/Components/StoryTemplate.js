// src/Components/StoryTemplate.js
import React from 'react';
import './Flashcards.css';  // Adjust the path based on your directory structure

function StoryTemplate({ storyTitle, chapterTitle, storyContent, flashcards, quizQuestions }) {
  return (
    <div>
      {/* Story Section */}
      <div className="story-content">
        <div className="story-text-box">
          <h2>{storyTitle}</h2>
          <h3>{chapterTitle}</h3>
          {storyContent.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Flashcards Section */}
        <h2>Flashcards</h2>
        <div className="flashcard-container">
          {flashcards.map((flashcard, index) => (
            <div className="flashcard" key={index} data-word={flashcard.word}>
              <div className="front">{flashcard.word}</div>
              <div className="back">{flashcard.meaning}</div>
            </div>
          ))}
        </div>

        {/* Quiz Section */}
        <h2>Quiz</h2>
        <form id="quizForm">
          {quizQuestions.map((question, index) => (
            <div className="question" key={index}>
              <p>{index + 1}. {question.text}</p>
              {question.options.map((option, idx) => (
                <label key={idx}>
                  <input type="radio" name={`q${index}`} value={option.value} /> {option.label}
                </label>
              ))}
            </div>
          ))}
          <button type="submit">Submit Quiz</button>
        </form>
      </div>
    </div>
  );
}

export default StoryTemplate;
