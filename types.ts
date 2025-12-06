export enum JapaneseLevel {
  Beginner = 'N5 (Beginner)',
  Elementary = 'N4 (Elementary)',
  Intermediate = 'N3 (Intermediate)',
  Advanced = 'N2/N1 (Advanced)',
}

export interface CurriculumItem {
  id: string;
  title: string;
  description: string;
  category: 'Grammar' | 'Vocabulary' | 'Kanji' | 'Culture';
  duration: string;
}

export interface QuizOption {
  text: string;
  isCorrect: boolean;
}

export interface Quiz {
  question: string;
  options: QuizOption[];
  explanation: string;
}

export interface LessonContent {
  title: string;
  introduction: string;
  sections: {
    heading: string;
    content: string; // Markdown supported
    exampleSentence?: {
      japanese: string;
      romaji: string;
      english: string;
    };
  }[];
  vocabulary: {
    word: string;
    reading: string;
    meaning: string;
    mnemonic: string;
  }[];
  quiz: Quiz;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
