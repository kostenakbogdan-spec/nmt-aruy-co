export interface CardItem {
  id: number;
  term: string;
  definition: string;
}

export interface QuestionItem {
  id: number;
  question: string;
  options: string[];
  correct: number;
}

export interface ThemeContent {
  title: string;
  cards: CardItem[];
  questions: QuestionItem[];
}

export const nmtData: Record<string, ThemeContent> = {
  theme2: {
    title: "Тема 2. Стародавня історія України",
    cards: [
      { id: 1, term: "Палеоліт", definition: "Давній кам'яний вік; поява першої людини на теренах України (стоянка Королево)." },
      { id: 2, term: "Трипільська культура", definition: "Енеолітична археологічна культура (V–IV тис. до н. е.) з великими протомістами та яскравою керамікою." },
      { id: 3, term: "Скіфи", definition: "Кочові племена іранського походження, що панували в Північному Причорномор'ї у VII–III ст. до н. е." }
    ],
    questions: [
      {
        id: 1,
        question: "Яка стоянка є найдавнішою пам'яткою палеоліту на теренах України?",
        options: ["Київська стоянка", "Королево", "Мізин", "Дроків"],
        correct: 1
      }
    ]
  },
  theme3: {
    title: "Тема 3. Русь-Україна (Київська держава)",
    cards: [
      { id: 1, term: "988 рік", definition: "Хрещення Русі-України князем Володимиром Великим." },
      { id: 2, term: "«Руська правда»", definition: "Перший писемний збірник законів Русі, започаткований Ярославом Мудрим." },
      { id: 3, term: "Збруцький ідол", definition: "Кам'яна статуя IX ст., знайдена в річці Збруч, що відображає язичницькі уявлення слов'ян." }
    ],
    questions: [
      {
        id: 1,
        question: "Коли відбулося офіційне хрещення Русі-України князем Володимиром Великим?",
        options: ["980 р.", "988 р.", "1019 р.", "1054 р."],
        correct: 1
      }
    ]
  }
};