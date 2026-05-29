import type { Quiz } from '../types';

export const quizzes: Quiz[] = [
  {
    id: 'q1', courseId: 'c1', title: 'Mathematics Quiz',
    questions: [
      { id: 'q1_1', question: 'Which of the following is an irrational number?', correctOptionId: 'b', options: [{ id: 'a', text: '1/2' }, { id: 'b', text: '√2' }, { id: 'c', text: '0.75' }, { id: 'd', text: '-3' }] },
      { id: 'q1_2', question: 'Solve for x: 3x - 9 = 0', correctOptionId: 'b', options: [{ id: 'a', text: 'x = 0' }, { id: 'b', text: 'x = 3' }, { id: 'c', text: 'x = 9' }, { id: 'd', text: 'x = -3' }] },
      { id: 'q1_3', question: 'In a right triangle with legs 3 and 4, what is the hypotenuse?', correctOptionId: 'a', options: [{ id: 'a', text: '5' }, { id: 'b', text: '6' }, { id: 'c', text: '7' }, { id: 'd', text: '√7' }] },
      { id: 'q1_4', question: 'The sum of angles in any triangle is:', correctOptionId: 'd', options: [{ id: 'a', text: '90°' }, { id: 'b', text: '270°' }, { id: 'c', text: '360°' }, { id: 'd', text: '180°' }] },
    ],
  },
  {
    id: 'q2', courseId: 'c2', title: 'English Literature Quiz',
    questions: [
      { id: 'q2_1', question: "What is the climax in Freytag's Pyramid?", correctOptionId: 'c', options: [{ id: 'a', text: 'The introduction of characters' }, { id: 'b', text: 'The resolution of the conflict' }, { id: 'c', text: 'The turning point of highest tension' }, { id: 'd', text: 'The falling action' }] },
      { id: 'q2_2', question: '"Life is a rollercoaster" is an example of:', correctOptionId: 'b', options: [{ id: 'a', text: 'Simile' }, { id: 'b', text: 'Metaphor' }, { id: 'c', text: 'Foreshadowing' }, { id: 'd', text: 'Symbolism' }] },
      { id: 'q2_3', question: 'What does PEA stand for in essay writing?', correctOptionId: 'c', options: [{ id: 'a', text: 'Point, Example, Argument' }, { id: 'b', text: 'Paragraph, Evidence, Analysis' }, { id: 'c', text: 'Point, Evidence, Analysis' }, { id: 'd', text: 'Plot, Engagement, Argument' }] },
      { id: 'q2_4', question: 'What does the green light symbolise in The Great Gatsby?', correctOptionId: 'c', options: [{ id: 'a', text: 'Jealousy' }, { id: 'b', text: 'Wealth' }, { id: 'c', text: "Gatsby's unattainable dreams" }, { id: 'd', text: 'The American landscape' }] },
    ],
  },
  {
    id: 'q3', courseId: 'c3', title: 'Programming Quiz',
    questions: [
      { id: 'q3_1', question: 'What will print("Hello, World!") output?', correctOptionId: 'b', options: [{ id: 'a', text: 'hello, world!' }, { id: 'b', text: 'Hello, World!' }, { id: 'c', text: '"Hello, World!"' }, { id: 'd', text: 'Nothing' }] },
      { id: 'q3_2', question: 'What data type is 3.14 in Python?', correctOptionId: 'c', options: [{ id: 'a', text: 'int' }, { id: 'b', text: 'str' }, { id: 'c', text: 'float' }, { id: 'd', text: 'bool' }] },
      { id: 'q3_3', question: 'What keyword defines a function in Python?', correctOptionId: 'd', options: [{ id: 'a', text: 'function' }, { id: 'b', text: 'func' }, { id: 'c', text: 'define' }, { id: 'd', text: 'def' }] },
      { id: 'q3_4', question: 'range(5) produces:', correctOptionId: 'b', options: [{ id: 'a', text: '1, 2, 3, 4, 5' }, { id: 'b', text: '0, 1, 2, 3, 4' }, { id: 'c', text: '0, 1, 2, 3, 4, 5' }, { id: 'd', text: '1, 2, 3, 4' }] },
    ],
  },
  {
    id: 'q4', courseId: 'c4', title: 'World History Quiz',
    questions: [
      { id: 'q4_1', question: 'What river was essential to ancient Egyptian civilization?', correctOptionId: 'c', options: [{ id: 'a', text: 'Tigris' }, { id: 'b', text: 'Amazon' }, { id: 'c', text: 'Nile' }, { id: 'd', text: 'Euphrates' }] },
      { id: 'q4_2', question: "Who was Rome's first emperor?", correctOptionId: 'b', options: [{ id: 'a', text: 'Julius Caesar' }, { id: 'b', text: 'Augustus (Octavian)' }, { id: 'c', text: 'Nero' }, { id: 'd', text: 'Caligula' }] },
      { id: 'q4_3', question: 'Around what year did Athenian democracy begin?', correctOptionId: 'a', options: [{ id: 'a', text: '508 BC' }, { id: 'b', text: '44 BC' }, { id: 'c', text: '776 BC' }, { id: 'd', text: '27 BC' }] },
      { id: 'q4_4', question: "Which city-state was Athens's great rival?", correctOptionId: 'c', options: [{ id: 'a', text: 'Rome' }, { id: 'b', text: 'Corinth' }, { id: 'c', text: 'Sparta' }, { id: 'd', text: 'Troy' }] },
    ],
  },
  {
    id: 'q5', courseId: 'c5', title: 'Physics Quiz',
    questions: [
      { id: 'q5_1', question: "Newton's second law states F = ?", correctOptionId: 'b', options: [{ id: 'a', text: 'mv' }, { id: 'b', text: 'ma' }, { id: 'c', text: '½mv²' }, { id: 'd', text: 'mgh' }] },
      { id: 'q5_2', question: 'The formula for kinetic energy is:', correctOptionId: 'c', options: [{ id: 'a', text: 'mgh' }, { id: 'b', text: 'Fd' }, { id: 'c', text: '½mv²' }, { id: 'd', text: 'ma' }] },
      { id: 'q5_3', question: 'Sound travels fastest through:', correctOptionId: 'd', options: [{ id: 'a', text: 'Vacuum' }, { id: 'b', text: 'Air' }, { id: 'c', text: 'Water' }, { id: 'd', text: 'Steel' }] },
      { id: 'q5_4', question: "Newton's first law is also known as the law of:", correctOptionId: 'c', options: [{ id: 'a', text: 'Acceleration' }, { id: 'b', text: 'Reaction' }, { id: 'c', text: 'Inertia' }, { id: 'd', text: 'Gravity' }] },
    ],
  },
  {
    id: 'q6', courseId: 'c6', title: 'Data Structures & Algorithms Quiz',
    questions: [
      { id: 'q6_1', question: 'What is the time complexity of accessing an element by index in an array?', correctOptionId: 'c', options: [{ id: 'a', text: 'O(n)' }, { id: 'b', text: 'O(log n)' }, { id: 'c', text: 'O(1)' }, { id: 'd', text: 'O(n²)' }] },
      { id: 'q6_2', question: 'Which sorting algorithm has O(n log n) worst-case time complexity?', correctOptionId: 'c', options: [{ id: 'a', text: 'Bubble Sort' }, { id: 'b', text: 'Insertion Sort' }, { id: 'c', text: 'Merge Sort' }, { id: 'd', text: 'Selection Sort' }] },
      { id: 'q6_3', question: 'In a Binary Search Tree, in-order traversal yields:', correctOptionId: 'c', options: [{ id: 'a', text: 'Random order' }, { id: 'b', text: 'Reverse sorted order' }, { id: 'c', text: 'Sorted order' }, { id: 'd', text: 'Level-by-level order' }] },
      { id: 'q6_4', question: 'A linked list is better than an array when you need frequent:', correctOptionId: 'b', options: [{ id: 'a', text: 'Random access' }, { id: 'b', text: 'Insertions and deletions' }, { id: 'c', text: 'Binary search' }, { id: 'd', text: 'Index-based lookups' }] },
    ],
  },
];
