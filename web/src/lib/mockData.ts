import { Course, Lesson, Exam } from './types';

// 1. COURSES DATA (Single Java Course)
export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Master Java from zero to hero',
    description: 'Master Java syntax, Object-Oriented Programming, Streams, and build robust backend applications.',
    totalLessons: 18,
    completedLessons: 0,
    // UPDATED LINE BELOW: Points to the file in your 'public' folder
    coverImage: '/java-logo-local.png', 
    difficulty: 'Intermediate',
    price: '$100'
  }
];

// 2. LESSONS DATA (Full 18 Topics)
export const MOCK_LESSONS: Lesson[] = [
  // LESSON 1
  {
    id: 'l1',
    title: '1. Basics of Java',
    type: 'text',
    xpReward: 50,
    completed: false,
    content: `
### Introduction to Java
Java is a high-level, class-based, object-oriented programming language.

**Key Components:**
- **JDK:** Development Kit (Compiler + Tools)
- **JVM:** Virtual Machine (Executes Bytecode)
- **JRE:** Runtime Environment (Libraries + JVM)

\`\`\`java
public class Main {
  public static void main(String[] args) {
    System.out.println("Hello World");
  }
}
\`\`\`
    `,
    quiz: [
      { id: 'q1', prompt: 'Which component executes the bytecode?', options: ['JDK', 'JVM', 'JRE', 'IDE'], correctIndex: 1 },
      { id: 'q2', prompt: 'What is the entry point of a Java program?', options: ['start()', 'run()', 'main()', 'init()'], correctIndex: 2 },
      { id: 'q3', prompt: 'Which is a primitive data type?', options: ['String', 'ArrayList', 'int', 'Scanner'], correctIndex: 2 },
    ]
  },

  // LESSON 2
  {
    id: 'l2',
    title: '2. Control Flow',
    type: 'text',
    xpReward: 50,
    completed: false,
    content: `
### Decision Making
Java uses standard logic conditions like \`if\`, \`else if\`, and \`switch\`.

\`\`\`java
int time = 20;
if (time < 18) {
  System.out.println("Good day.");
} else {
  System.out.println("Good evening.");
}
\`\`\`

### Loops
- **For Loop:** When you know the iteration count.
- **While Loop:** Loops while a condition is true.
- **Do-While:** Executes at least once.
    `,
    quiz: [
      { id: 'q1', prompt: 'Which loop always executes at least once?', options: ['For', 'While', 'Do-While', 'Enhanced For'], correctIndex: 2 },
      { id: 'q2', prompt: 'Which keyword stops a loop?', options: ['stop', 'break', 'return', 'exit'], correctIndex: 1 },
      { id: 'q3', prompt: 'What is the syntax for an enhanced for loop?', options: ['for (type var : array)', 'for (var in array)', 'loop(array)', 'foreach (var : array)'], correctIndex: 0 },
    ]
  },

  // LESSON 3
  {
    id: 'l3',
    title: '3. Arrays & Strings',
    type: 'text',
    xpReward: 50,
    completed: false,
    content: `
### Arrays
Arrays store multiple values of the same type.
\`\`\`java
String[] cars = {"Volvo", "BMW", "Ford"};
\`\`\`

### Strings
Strings in Java are **immutable**.
\`\`\`java
String txt = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
System.out.println("The length is: " + txt.length());
\`\`\`
Use **StringBuilder** for mutable strings to improve performance.
    `,
    quiz: [
      { id: 'q1', prompt: 'Are Strings mutable in Java?', options: ['Yes', 'No', 'Only if declared static', 'Only in loops'], correctIndex: 1 },
      { id: 'q2', prompt: 'How do you check array size?', options: ['.size()', '.length()', '.length', '.count'], correctIndex: 2 },
      { id: 'q3', prompt: 'Which class is mutable?', options: ['String', 'StringBuilder', 'Char', 'FinalString'], correctIndex: 1 },
    ]
  },

  // LESSON 4
  {
    id: 'l4',
    title: '4. Object-Oriented Programming (OOP)',
    type: 'text',
    xpReward: 100,
    completed: false,
    content: `
### Classes and Objects
A Class is a blueprint; an Object is an instance.

\`\`\`java
public class Car {
  int year = 2025;
}
Car myCar = new Car();
\`\`\`

### OOP Pillars
1. **Encapsulation:** Hiding data (private fields).
2. **Inheritance:** \`extends\` keyword.
3. **Polymorphism:** Overloading vs Overriding.
4. **Abstraction:** Abstract classes & Interfaces.
    `,
    quiz: [
      { id: 'q1', prompt: 'Which keyword creates an object?', options: ['create', 'class', 'new', 'object'], correctIndex: 2 },
      { id: 'q2', prompt: 'Which keyword is used for inheritance?', options: ['implements', 'inherits', 'extends', 'super'], correctIndex: 2 },
      { id: 'q3', prompt: 'Method Overloading happens...', options: ['In different classes', 'In the same class', 'At runtime', 'Only with static methods'], correctIndex: 1 },
    ]
  },

  // LESSON 5
  {
    id: 'l5',
    title: '5. Deep OOP Concepts',
    type: 'text',
    xpReward: 75,
    completed: false,
    content: `
### Static Keyword
Belongs to the class, not instances.
\`\`\`java
static void myStaticMethod() { ... }
\`\`\`

### Inner Classes
Classes nested within classes for logical grouping.

### Object Class
The parent of all classes. Contains \`toString()\`, \`equals()\`, and \`hashCode()\`.
    `,
    quiz: [
      { id: 'q1', prompt: 'Can you call a static method without creating an object?', options: ['Yes', 'No', 'Only in main', 'Only in interface'], correctIndex: 0 },
      { id: 'q2', prompt: 'What is the root class of all Java classes?', options: ['Class', 'Main', 'Object', 'Root'], correctIndex: 2 },
      { id: 'q3', prompt: 'Which method returns a string representation of an object?', options: ['print()', 'getString()', 'toString()', 'valueOf()'], correctIndex: 2 },
    ]
  },

  // LESSON 6
  {
    id: 'l6',
    title: '6. Exception Handling',
    type: 'text',
    xpReward: 75,
    completed: false,
    content: `
### Try-Catch
Handle runtime errors to prevent crashes.

\`\`\`java
try {
  int[] myNumbers = {1, 2, 3};
  System.out.println(myNumbers[10]);
} catch (Exception e) {
  System.out.println("Something went wrong.");
} finally {
  System.out.println("Always runs.");
}
\`\`\`

**Throw:** Create custom errors.
    `,
    quiz: [
      { id: 'q1', prompt: 'Which block always executes?', options: ['try', 'catch', 'finally', 'throws'], correctIndex: 2 },
      { id: 'q2', prompt: 'Which keyword throws an exception manually?', options: ['throws', 'throw', 'catch', 'error'], correctIndex: 1 },
      { id: 'q3', prompt: 'Checked exceptions are checked at...', options: ['Runtime', 'Compile time', 'Execution time', 'Never'], correctIndex: 1 },
    ]
  },

  // LESSON 7
  {
    id: 'l7',
    title: '7. Collections Framework',
    type: 'text',
    xpReward: 100,
    completed: false,
    content: `
### Lists, Sets, Maps
- **ArrayList:** Resizable array.
- **HashSet:** Unique items only.
- **HashMap:** Key-Value pairs.

\`\`\`java
ArrayList<String> cars = new ArrayList<String>();
cars.add("Volvo");
\`\`\`
    `,
    quiz: [
      { id: 'q1', prompt: 'Which collection does NOT allow duplicates?', options: ['List', 'Set', 'Map', 'Array'], correctIndex: 1 },
      { id: 'q2', prompt: 'How do you add an item to an ArrayList?', options: ['.push()', '.insert()', '.add()', '.append()'], correctIndex: 2 },
      { id: 'q3', prompt: 'HashMap stores data as...', options: ['Indexes', 'Key-Value pairs', 'Linked Nodes', 'Trees'], correctIndex: 1 },
    ]
  },

  // LESSON 8
  {
    id: 'l8',
    title: '8. Generics',
    type: 'text',
    xpReward: 75,
    completed: false,
    content: `
### Why Generics?
They enable types (classes and interfaces) to be parameters when defining classes, interfaces and methods. This provides stronger type checks at compile time.

\`\`\`java
public class Box<T> {
   private T t;
}
\`\`\`
    `,
    quiz: [
      { id: 'q1', prompt: 'What symbol represents a Generic type?', options: ['()', '[]', '<>', '{}'], correctIndex: 2 },
      { id: 'q2', prompt: 'Generics provide type safety at...', options: ['Runtime', 'Compile time', 'Load time', 'None'], correctIndex: 1 },
      { id: 'q3', prompt: 'Can you use primitive types in Generics?', options: ['Yes', 'No (use Wrappers)', 'Only int', 'Only double'], correctIndex: 1 },
    ]
  },

  // LESSON 9
  {
    id: 'l9',
    title: '9. File I/O',
    type: 'text',
    xpReward: 75,
    completed: false,
    content: `
### Reading & Writing
Use classes from \`java.io\` package.

- **File:** Represents a file path.
- **Scanner / BufferedReader:** Read text.
- **FileWriter:** Write text.

\`\`\`java
File myObj = new File("filename.txt");
\`\`\`
    `,
    quiz: [
      { id: 'q1', prompt: 'Which package contains File classes?', options: ['java.util', 'java.io', 'java.net', 'java.file'], correctIndex: 1 },
      { id: 'q2', prompt: 'Which class is used to write to a file?', options: ['FileReader', 'FileWriter', 'FileScanner', 'FileOutput'], correctIndex: 1 },
      { id: 'q3', prompt: 'Serializable interface is used for...', options: ['Saving object state', 'Creating files', 'Reading text', 'Deleting files'], correctIndex: 0 },
    ]
  },

  // LESSON 10
  {
    id: 'l10',
    title: '10. Threads & Concurrency',
    type: 'text',
    xpReward: 150,
    completed: false,
    content: `
### Multithreading
Running two or more parts of a program concurrently.

Ways to create a thread:
1. Extend **Thread** class.
2. Implement **Runnable** interface.

\`\`\`java
public void run() {
  System.out.println("Thread running");
}
\`\`\`
    `,
    quiz: [
      { id: 'q1', prompt: 'Which method starts a thread?', options: ['run()', 'start()', 'init()', 'go()'], correctIndex: 1 },
      { id: 'q2', prompt: 'Which interface is preferred for creating threads?', options: ['Thread', 'Runnable', 'Callable', 'Future'], correctIndex: 1 },
      { id: 'q3', prompt: 'synchronized keyword is used to...', options: ['Speed up threads', 'Prevent thread interference', 'Stop threads', 'Kill threads'], correctIndex: 1 },
    ]
  },

  // LESSON 11
  {
    id: 'l11',
    title: '11. Java Networking',
    type: 'text',
    xpReward: 100,
    completed: false,
    content: `
### Sockets
Java provides \`java.net\` package for networking.
- **Socket:** Client side.
- **ServerSocket:** Server side.

\`\`\`java
ServerSocket server = new ServerSocket(8080);
Socket client = server.accept();
\`\`\`
    `,
    quiz: [
      { id: 'q1', prompt: 'Which class is used for the server side?', options: ['Socket', 'ServerSocket', 'NetSocket', 'Server'], correctIndex: 1 },
      { id: 'q2', prompt: 'TCP is...', options: ['Connectionless', 'Connection-oriented', 'Unreliable', 'Fastest'], correctIndex: 1 },
      { id: 'q3', prompt: 'UDP is good for...', options: ['File transfer', 'Video Streaming', 'Banking', 'Email'], correctIndex: 1 },
    ]
  },

  // LESSON 12
  {
    id: 'l12',
    title: '12. JDBC (Database)',
    type: 'text',
    xpReward: 100,
    completed: false,
    content: `
### Java Database Connectivity
Standard API for database-independent connectivity.

Steps:
1. Register Driver.
2. Create Connection.
3. Create Statement.
4. Execute Query.
5. Close Connection.
    `,
    quiz: [
      { id: 'q1', prompt: 'Which interface establishes connection?', options: ['DriverManager', 'Connection', 'Statement', 'Result'], correctIndex: 1 },
      { id: 'q2', prompt: 'To read data, we use...', options: ['executeUpdate', 'executeQuery', 'executeDelete', 'executeAll'], correctIndex: 1 },
      { id: 'q3', prompt: 'PreparedStatement prevents...', options: ['Deadlocks', 'SQL Injection', 'Timeout', 'Memory leaks'], correctIndex: 1 },
    ]
  },

  // LESSON 13
  {
    id: 'l13',
    title: '13. Java 8+ Features',
    type: 'text',
    xpReward: 100,
    completed: false,
    content: `
### Modern Java
- **Lambda Expressions:** \`n -> n * 2\`
- **Streams API:** Process sequences of elements.
- **Optional:** Avoid NullPointerException.

\`\`\`java
List<String> names = list.stream()
    .filter(s -> s.startsWith("A"))
    .collect(Collectors.toList());
\`\`\`
    `,
    quiz: [
      { id: 'q1', prompt: 'Lambda expressions are used primarily with...', options: ['Abstract classes', 'Functional Interfaces', 'Variables', 'Loops'], correctIndex: 1 },
      { id: 'q2', prompt: 'Streams API is used for...', options: ['IO operations', 'Functional-style operations', 'Networking', 'Database'], correctIndex: 1 },
      { id: 'q3', prompt: 'Optional class is used to...', options: ['Speed up code', 'Handle nulls gracefully', 'Create streams', 'Define variables'], correctIndex: 1 },
    ]
  },

  // LESSON 14
  {
    id: 'l14',
    title: '14. Java GUI (JavaFX)',
    type: 'text',
    xpReward: 75,
    completed: false,
    content: `
### Desktop Apps
JavaFX is the modern toolkit for Java GUIs. It uses a Scene Graph hierarchy.

- **Stage:** Top-level container (Window).
- **Scene:** Container for content.
- **Nodes:** Visual elements (Buttons, Text).
    `,
    quiz: [
      { id: 'q1', prompt: 'Which is the top-level container in JavaFX?', options: ['Scene', 'Stage', 'Pane', 'Window'], correctIndex: 1 },
      { id: 'q2', prompt: 'Which file type handles layout in JavaFX?', options: ['.java', '.fxml', '.xml', '.html'], correctIndex: 1 },
      { id: 'q3', prompt: 'Swing is considered...', options: ['Newer than JavaFX', 'Older/Legacy', 'The standard', 'Faster'], correctIndex: 1 },
    ]
  },

  // LESSON 15
  {
    id: 'l15',
    title: '15. Design Patterns',
    type: 'text',
    xpReward: 150,
    completed: false,
    content: `
### Common Patterns
- **Singleton:** Only one instance of a class.
- **Factory:** Creates objects without specifying exact class.
- **Observer:** Notify subscribers of changes.

\`\`\`java
public class Singleton {
  private static Singleton instance = new Singleton();
  private Singleton() {} // private constructor
}
\`\`\`
    `,
    quiz: [
      { id: 'q1', prompt: 'Singleton pattern ensures...', options: ['Multiple instances', 'Single instance', 'No instances', 'Thread safety only'], correctIndex: 1 },
      { id: 'q2', prompt: 'MVC stands for...', options: ['Model View Container', 'Model View Controller', 'Main View Class', 'Make View Create'], correctIndex: 1 },
      { id: 'q3', prompt: 'Which pattern is used for event handling?', options: ['Factory', 'Observer', 'Builder', 'Adapter'], correctIndex: 1 },
    ]
  },

  // LESSON 16
  {
    id: 'l16',
    title: '16. Build Tools',
    type: 'text',
    xpReward: 50,
    completed: false,
    content: `
### Maven & Gradle
Tools to automate building, testing, and dependency management.

**Maven:** Uses \`pom.xml\`.
**Gradle:** Uses \`build.gradle\`.

They automatically download libraries (JARs) from central repositories.
    `,
    quiz: [
      { id: 'q1', prompt: 'Maven uses which file for config?', options: ['config.xml', 'pom.xml', 'build.xml', 'maven.json'], correctIndex: 1 },
      { id: 'q2', prompt: 'Gradle is based on...', options: ['XML', 'Groovy/Kotlin', 'JSON', 'YAML'], correctIndex: 1 },
      { id: 'q3', prompt: 'What is the main purpose of these tools?', options: ['Writing code', 'Dependency Management', 'Designing UI', 'Hosting DB'], correctIndex: 1 },
    ]
  },

  // LESSON 17
  {
    id: 'l17',
    title: '17. Testing',
    type: 'text',
    xpReward: 100,
    completed: false,
    content: `
### JUnit
The standard testing framework for Java.

**Annotations:**
- \`@Test\`: Identifies a test method.
- \`@Before\`: Runs before each test.
- \`@After\`: Runs after each test.

\`\`\`java
@Test
void testAdd() {
  assertEquals(2, 1 + 1);
}
\`\`\`
    `,
    quiz: [
      { id: 'q1', prompt: 'Which annotation marks a test method?', options: ['@Run', '@Check', '@Test', '@Assert'], correctIndex: 2 },
      { id: 'q2', prompt: 'Mockito is used for...', options: ['Running tests', 'Mocking dependencies', 'Compiling code', 'Deploying apps'], correctIndex: 1 },
      { id: 'q3', prompt: 'assertEquals is used to...', options: ['Print result', 'Validate result', 'Calculate result', 'Ignore result'], correctIndex: 1 },
    ]
  },

  // LESSON 18
  {
    id: 'l18',
    title: '18. Advanced Frameworks',
    type: 'text',
    xpReward: 200,
    completed: false,
    content: `
### Spring Boot
Simplifies Spring development.

### Hibernate
ORM that maps Java classes to SQL tables.

### Microservices
Splitting a monolith into small, independent services communicating via APIs (REST).
    `,
    quiz: [
      { id: 'q1', prompt: 'Spring Boot is famous for...', options: ['Manual config', 'Auto-configuration', 'Slow speed', 'Only frontend'], correctIndex: 1 },
      { id: 'q2', prompt: 'Hibernate maps Classes to...', options: ['APIs', 'Tables', 'Files', 'Networks'], correctIndex: 1 },
      { id: 'q3', prompt: 'Microservices communicate via...', options: ['Shared Memory', 'APIs (REST/gRPC)', 'Global Variables', 'Direct DB access'], correctIndex: 1 },
    ]
  }
];

// 3. FINAL EXAM
export const MOCK_EXAM: Exam = {
  id: 'exam1',
  courseId: 'c1',
  title: 'Java Master Certification',
  durationMinutes: 45,
  questions: [
    { id: 'q1', prompt: 'Which interface is for Threads?', options: ['Runner', 'Readable', 'Runnable', 'Threadable'], correctIndex: 2 },
    { id: 'q2', prompt: 'Result of .stream() on Collection?', options: ['Sorts it', 'Creates Stream', 'Stringify', 'Clear'], correctIndex: 1 },
    { id: 'q3', prompt: 'Prevents SQL Injection?', options: ['Statement', 'PreparedStatement', 'Callable', 'Direct'], correctIndex: 1 },
    { id: 'q4', prompt: 'Which keyword is used for inheritance?', options: ['implements', 'extends', 'inherits', 'super'], correctIndex: 1 },
    { id: 'q5', prompt: 'Which collection does NOT allow duplicates?', options: ['List', 'Set', 'Map', 'Array'], correctIndex: 1 }
  ]
};