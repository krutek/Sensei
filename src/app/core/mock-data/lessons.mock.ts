import { Practice } from '../models/practice';

export const Practices: Practice[] = [
  {
    id: 1,
    title: 'Restaurant - 1',
    description: 'Basic vocabulary',

    vocabulary: [
      {
        japanese: 'みず',
        english: 'Water',
        polish: 'Woda'
      },
      {
        japanese: 'おちゃ',
        english: 'Tea',
        polish: 'Herbata'
      },
      {
        japanese: 'ごはん',
        english: 'Rice',
        polish: 'Ryż'
      }
    ],

    questions: [
      {
        question: 'What means みず?',
        answers: [
          'Tea',
          'Coffee',
          'Water',
          'Milk'
        ],
        correctAnswer: 2
      },
      {
        question: 'What means おちゃ?',
        answers: [
          'Tea',
          'Juice',
          'Rice',
          'Beer'
        ],
        correctAnswer: 0
      }
    ]
  },

  {
    id: 2,
    title: 'Restaurant - 2',
    description: 'Ordering food',

    vocabulary: [
      {
        japanese: 'にく',
        english: 'Meat',
        polish: 'Mięso'
      },
      {
        japanese: 'さかな',
        english: 'Fish',
        polish: 'Ryba'
      },
      {
        japanese: 'たまご',
        english: 'Egg',
        polish: 'Jajko'
      }
    ],

    questions: [
      {
        question: 'What means さかな?',
        answers: [
          'Fish',
          'Chicken',
          'Rice',
          'Soup'
        ],
        correctAnswer: 0
      }
    ]
  },

  {
    id: 3,
    title: 'Travel',
    description: 'Airport vocabulary',

    vocabulary: [
      {
        japanese: 'ひこうき',
        english: 'Airplane',
        polish: 'Samolot'
      },
      {
        japanese: 'くうこう',
        english: 'Airport',
        polish: 'Lotnisko'
      },
      {
        japanese: 'きっぷ',
        english: 'Ticket',
        polish: 'Bilet'
      }
    ],

    questions: [
      {
        question: 'What means くうこう?',
        answers: [
          'Airport',
          'Station',
          'Hotel',
          'Restaurant'
        ],
        correctAnswer: 0
      }
    ]
  }
];