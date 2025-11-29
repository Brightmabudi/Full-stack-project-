import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// FIX: We add ': any[]' here to stop TypeScript from complaining about the JSON structure
const lessonsData: any[] = [
  {
    id: 'l1', title: '1. Basics of Java', type: 'text', xp: 50,
    content: '### Introduction to Java\nJava is a high-level, class-based, object-oriented programming language.\n\n**Key Components:**\n- **JDK:** Development Kit\n- **JVM:** Virtual Machine',
    quiz: [
      { id: 'q1', prompt: 'Which component executes bytecode?', options: ['JDK', 'JVM', 'JRE', 'IDE'], correctIndex: 1 },
      { id: 'q2', prompt: 'Entry point of a Java program?', options: ['start()', 'run()', 'main()', 'init()'], correctIndex: 2 },
      { id: 'q3', prompt: 'Which is a primitive type?', options: ['String', 'ArrayList', 'int', 'Scanner'], correctIndex: 2 },
    ]
  },
  {
    id: 'l2', title: '2. Control Flow', type: 'text', xp: 50,
    content: '### Decision Making\nJava uses logic conditions like `if`, `else`, and `switch`.\n\n### Loops\n- **For:** Iteration count known.\n- **While:** Condition based.',
    quiz: [
      { id: 'q1', prompt: 'Which loop always executes at least once?', options: ['For', 'While', 'Do-While', 'Enhanced'], correctIndex: 2 },
      { id: 'q2', prompt: 'Which keyword stops a loop?', options: ['stop', 'break', 'return', 'exit'], correctIndex: 1 },
      { id: 'q3', prompt: 'Syntax for enhanced for loop?', options: ['for (type var : array)', 'foreach (var in array)', 'loop(array)', 'for (i=0)'], correctIndex: 0 },
    ]
  },
  {
    id: 'l3', title: '3. Arrays & Strings', type: 'text', xp: 50,
    content: '### Arrays\nFixed-size containers.\n\n### Strings\nImmutable text objects. Use StringBuilder for mutable text.',
    quiz: [
      { id: 'q1', prompt: 'Are Strings mutable in Java?', options: ['Yes', 'No', 'Sometimes', 'Only primitives'], correctIndex: 1 },
      { id: 'q2', prompt: 'Check array size?', options: ['.size()', '.length()', '.length', '.count'], correctIndex: 2 },
      { id: 'q3', prompt: 'Which class is mutable?', options: ['String', 'StringBuilder', 'Char', 'Integer'], correctIndex: 1 },
    ]
  },
  {
    id: 'l4', title: '4. OOP Basics', type: 'text', xp: 100,
    content: '### Pillars of OOP\n1. Encapsulation\n2. Inheritance\n3. Polymorphism\n4. Abstraction',
    quiz: [
      { id: 'q1', prompt: 'Keyword to create an object?', options: ['create', 'class', 'new', 'object'], correctIndex: 2 },
      { id: 'q2', prompt: 'Keyword for inheritance?', options: ['implements', 'inherits', 'extends', 'super'], correctIndex: 2 },
      { id: 'q3', prompt: 'Overloading happens...', options: ['In different classes', 'In same class', 'At runtime', 'Never'], correctIndex: 1 },
    ]
  },
  // Note: You can add lessons l5 to l18 here following the same format
];

async function main() {
  console.log('🌱 Starting seed...');

  // 1. Clean the database
  await prisma.exam.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.course.deleteMany();
  await prisma.user.deleteMany();

  // 2. Create User
  const user = await prisma.user.create({
    data: {
      id: 'u1',
      email: 'student@test.com',
      name: 'Student One',
      password: 'password123',
      xp: 1250,
      streak: 5,
      level: 3,
    },
  });
  console.log(`👤 Created user: ${user.name}`);

  // 3. Create Course
  const course = await prisma.course.create({
    data: {
      id: 'c1',
      title: 'Java Programming',
      description: 'Master Java syntax, Object-Oriented Programming, Streams, and build robust backend applications.',
      coverImage: '/new-java-logo.png',
      difficulty: 'Intermediate',
      price: '$100',
    },
  });
  console.log(`📚 Created course: ${course.title}`);

  // 4. Create Lessons Loop
  for (const lesson of lessonsData) {
    await prisma.lesson.create({
      data: {
        id: lesson.id,
        courseId: 'c1',
        title: lesson.title,
        content: lesson.content,
        // The simple fields are fine, but TypeScript struggles with
        // implicit object array structures inside the 'quiz' Json field.
        // We cast the whole data object to 'any' to bypass strict TS checking on the input fields.
        type: lesson.type, 
        xpReward: lesson.xp,
        order: parseInt(lesson.id.replace('l', '')),
        quiz: lesson.quiz as any, 
      } as any, // ⬅️ FIX: Cast the entire 'data' object to 'any'
    });
  }
  console.log(`📝 Created ${lessonsData.length} lessons`);
  // 5. Create Exam
  await prisma.exam.create({
    data: {
      id: 'exam1',
      courseId: 'c1',
      title: 'Java Master Certification',
      durationMinutes: 45,
      questions: [
        { id: 'q1', prompt: 'Which interface is for Threads?', options: ['Runner', 'Readable', 'Runnable', 'Threadable'], correctIndex: 2 },
        { id: 'q2', prompt: 'Result of .stream() on Collection?', options: ['Sorts it', 'Creates Stream', 'Stringify', 'Clear'], correctIndex: 1 },
        { id: 'q3', prompt: 'Prevents SQL Injection?', options: ['Statement', 'PreparedStatement', 'Callable', 'Direct'], correctIndex: 1 },
      ],
    },
  });

  console.log('✅ Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });