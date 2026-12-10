/* Lesson content. One object per lesson folder, matched by its two-digit number.

   Text fields use a tiny markdown: `code` and **bold**.
   Code and expected output use c`...`, which keeps backslashes exactly as typed,
   so c`printf("hi\n");` is the C source you'd type.

   section.items can hold:
     "a paragraph"
     { code: c`...`, label: "Example", input: "12 7" }   // input: what scanf reads
     { table: { head: [...], rows: [[...]] }, sheet: "Name" }   // sheet: also shown on the Revise page
     { note: "text", title: "Good to know" }
   quiz:  { q, code?, o: [options], a: index of the right option, why? }
   tasks: { t, start, expect, sol, hint?, input? }   // expect is compared with the printed output
   inputs:    { "file.c": "sample input" }   // pre-filled input for your own files that use scanf
   fileNotes: { "file.c": "text" }           // a "Look closer" note shown above one of your files */

const c = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '');

window.LESSONS = [
/* ------------------------------------------------------------------ 01 */
{
  n: '01', slug: 'basics', title: 'Basics', group: 'Getting started',
  short: 'Your first program, comments, escape sequences and naming rules.',
  lede: 'C is a compiled language from 1972 that still runs operating systems, phones and microcontrollers. Every C program starts the same way: include a header, write main(), print something.',
  sections: [
    { h: 'Your first program', items: [
      'Every program in this course has the same skeleton. Run it, then change the text between the quotes.',
      { code: c`
#include <stdio.h>

int main() {
    printf("Hello, World!");
    return 0;
}`, label: 'hello-world.c' },
      { table: { head: ['Line', 'What it does'], rows: [
        ['`#include <stdio.h>`', 'Brings in the **st**andard **i**nput/**o**utput library, which is where `printf` and `scanf` live.'],
        ['`int main() {`', 'The function where every C program starts. `int` means it hands back a whole number when it finishes.'],
        ['`printf("...");`', 'Prints text. Every statement ends with a semicolon.'],
        ['`return 0;`', 'Ends `main` and tells the system the program finished without problems.'],
        ['`}`', 'Closes the body of `main`.'],
      ]}},
      { title: 'Good to know', note: 'C was created by **Dennis Ritchie** at Bell Labs in 1972, to write the Unix operating system. A **compiler** such as gcc translates the whole file into machine code before anything runs. Here in the browser, an interpreter plays that role so you can press Run.' },
    ]},
    { h: 'Comments', items: [
      'Comments are notes for people. The compiler throws them away. `//` comments out the rest of a line; `/* ... */` can span many lines.',
      { code: c`
#include <stdio.h>

int main() {
    // a single-line comment
    printf("This line runs.\n");
    // printf("This line is switched off.\n");
    /*
       a multi-line comment
       can cover several lines
    */
    printf("So does this one.\n");
    return 0;
}` },
      { title: 'Shortcut', note: 'In VS Code, **Ctrl + /** turns the selected lines into comments, or back again.' },
    ]},
    { h: 'Escape sequences', items: [
      'Some characters can\'t be typed straight into a string. A backslash starts an **escape sequence**: two characters that stand for one special character.',
      { sheet: 'Escape sequences', table: { head: ['Sequence', 'Means', 'Example', 'Prints'], rows: [
        ['`\\n`', 'New line', '`"a\\nb"`', 'a, then b on the next line'],
        ['`\\t`', 'Tab', '`"a\\tb"`', 'a, a tab gap, b'],
        ['`\\"`', 'Double quote', '`"say \\"hi\\""`', 'say "hi"'],
        ['`\\\\`', 'Backslash', '`"C:\\\\temp"`', 'C:\\temp'],
        ['`\\\'`', 'Single quote', '`\'\\\'\'`', '\''],
        ['`\\a`', 'Alert (bell)', '`"\\a"`', 'a beep on a real terminal, nothing here'],
        ['`\\0`', 'Null character', '`"hi\\0there"`', 'hi (a string stops at \\0)'],
      ]}},
      { code: c`
#include <stdio.h>

int main() {
    printf("there is a huge space between you\tand\tme.\n");
    printf("he said, \"I will come by 5pm\".\n");
    printf("first line\nsecond line\n");
    return 0;
}` },
      { title: 'Common mix-up', note: '`printf` does not add a new line for you. Two `printf` calls without `\\n` print on the same line.' },
    ]},
    { h: 'Naming rules for identifiers', items: [
      'An **identifier** is a name you choose: for a variable, a function or anything else.',
      { table: { head: ['Rule', 'Valid', 'Not valid'], rows: [
        ['Letters, digits and underscores only', '`age_45`', '`my-age`, `my age`'],
        ['Must start with a letter or underscore', '`_age`', '`1_age`'],
        ['Case sensitive', '`age` and `Age` are different', ''],
        ['Can\'t be a keyword', '`total`', '`int`, `return`'],
      ]}},
      { code: c`
#include <stdio.h>

int main() {
    int age = 45, Age = 56, _age = 67;
    printf("age : %d\n", age);
    printf("Age : %d\n", Age);
    printf("_age : %d\n", _age);
    return 0;
}` },
    ]},
  ],
  terms: [
    ['C', 'A compiled, general-purpose language created by Dennis Ritchie at Bell Labs in 1972.'],
    ['Header file', 'A file such as `stdio.h` that declares ready-made functions. `#include` brings it into your program.'],
    ['main()', 'The function where every C program starts running.'],
    ['Statement', 'One instruction. In C, most statements end with a semicolon `;`.'],
    ['Compiler', 'A program that translates the whole source file into machine code before it runs.'],
    ['Comment', 'A note for people that the compiler ignores: `// ...` or `/* ... */`.'],
    ['Escape sequence', 'A backslash and a character that together stand for one special character, such as `\\n`.'],
    ['Identifier', 'A name you give to a variable, function or other item.'],
  ],
  quiz: [
    { q: 'Who created C?', o: ['Dennis Ritchie', 'Guido van Rossum', 'Bjarne Stroustrup', 'James Gosling'], a: 0, why: 'Van Rossum created Python, Stroustrup C++ and Gosling Java.' },
    { q: 'Where does every C program start running?', o: ['main()', 'The first line of the file', 'printf()', '#include'], a: 0 },
    { q: 'What does this print?', code: c`
printf("A");
printf("B\n");
printf("C");`, o: ['AB, then C on the next line', 'A, B and C on separate lines', 'ABC', 'A, then BC'], a: 0, why: '`printf` only moves to a new line where you write `\\n`.' },
    { q: 'Which is a valid identifier?', o: ['_total', '2total', 'total-marks', 'int'], a: 0, why: 'Names can\'t start with a digit, contain `-`, or be a keyword.' },
    { q: 'Which escape sequence prints a tab?', o: ['\\t', '\\n', '\\a', '/t'], a: 0 },
  ],
  tasks: [
    { t: 'Print exactly `Hello, World!`', start: c`
#include <stdio.h>

int main() {
    // write your code here
    return 0;
}`, expect: 'Hello, World!', sol: c`
#include <stdio.h>

int main() {
    printf("Hello, World!");
    return 0;
}` },
    { t: 'Using one `printf`, print the two lines below. The gap is a tab: use `\\t`.', start: c`
#include <stdio.h>

int main() {

    return 0;
}`, expect: c`
name	company
dario	anthropic`, hint: 'Use \\t between the words and \\n between the lines.', sol: c`
#include <stdio.h>

int main() {
    printf("name\tcompany\ndario\tanthropic");
    return 0;
}` },
  ],
  fileNotes: {
    'escape-sequence-try-it-out.c': 'The `\\a` (bell) makes a beep in a real terminal. Browsers have no bell, so here it prints nothing.',
  },
},

/* ------------------------------------------------------------------ 02 */
{
  n: '02', slug: 'variables-and-data-types', title: 'Variables and data types', group: 'Getting started',
  short: 'int, float, double, char, bool, const, sizeof and type conversion.',
  lede: 'A variable is a named box in memory. In C you must say what kind of data each box holds before you use it, and that type never changes.',
  sections: [
    { h: 'Declaring a variable', items: [
      'A **declaration** names the variable and its type. **Initialisation** gives it its first value. You can do both at once.',
      { code: c`
#include <stdio.h>

int main() {
    int age;          // declaration
    age = 45;         // initialisation
    int yob = 2000;   // both at once
    int num1 = 56, num2 = 67;   // several in one line

    printf("age : %d, born : %d\n", age, yob);
    printf("num1 : %d, num2 : %d\n", num1, num2);
    return 0;
}` },
      { title: 'Watch out', note: 'A variable you declare but never set holds **garbage**: whatever was left in that memory. Always give it a starting value before you read it.' },
    ]},
    { h: 'The basic data types', items: [
      { sheet: 'Data types', table: { head: ['Type', 'Holds', 'Example', 'Format', 'Size here'], rows: [
        ['`int`', 'Whole numbers', '`int age = 22;`', '`%d` or `%i`', '4 bytes'],
        ['`float`', 'Decimals, about 6 digits of precision', '`float cgpa = 8.91;`', '`%f`', '4 bytes'],
        ['`double`', 'Decimals, about 15 digits of precision', '`double pi = 3.14159265358979;`', '`%lf` (or `%f` in printf)', '8 bytes'],
        ['`char`', 'One character', '`char grade = \'S\';`', '`%c`', '1 byte'],
        ['`bool`', '`true` (1) or `false` (0); needs `<stdbool.h>`', '`bool ok = true;`', '`%d`', '1 byte'],
      ]}},
      { code: c`
#include <stdio.h>

int main() {
    char grade = 'S';
    float cgpa = 8.91;
    double balance = 450.5667788954433221;
    double speed_of_light = 3e8;   // 3 x 10^8

    printf("my cgpa is %.2f\n", cgpa);
    printf("my grade is %c\n", grade);
    printf("balance : %.10lf\n", balance);
    printf("speed of light : %.0lf\n", speed_of_light);
    return 0;
}`, label: 'float-data-type.c, tidied' },
      '`%.2f` means "two digits after the point". Without a precision, `%f` always prints six.',
    ]},
    { h: 'char is a small number', items: [
      'A `char` stores a number, the character\'s **ASCII code**. `%c` shows it as a letter, `%d` as the number.',
      { code: c`
#include <stdio.h>

int main() {
    char grade = 'S';
    char other = 83;
    printf("%c is stored as %d\n", grade, grade);
    printf("83 printed with %%c is %c\n", other);
    printf("'A' + 1 is %c\n", 'A' + 1);
    return 0;
}` },
      { title: 'Common mix-up', note: 'A `char` uses **single** quotes: `\'S\'`. Double quotes, `"S"`, make a string, which is a different thing (you\'ll meet it in Strings).' },
    ]},
    { h: 'Constants and sizeof', items: [
      '`const` makes a variable read-only. Trying to change it is a compile error. By convention, constant names are often written in capitals.',
      '`sizeof` gives the number of bytes a type or variable takes up. 1 byte is 8 bits.',
      { code: c`
#include <stdio.h>

int main() {
    const float PI = 3.1415;
    // PI = 1.2345;   // error: PI is read-only

    printf("PI : %f\n", PI);
    printf("int : %d bytes\n", (int) sizeof(int));
    printf("char : %d byte\n", (int) sizeof(char));
    printf("float : %d bytes\n", (int) sizeof(float));
    printf("double : %d bytes\n", (int) sizeof(double));
    return 0;
}` },
      { title: 'Good to know', note: 'Sizes can differ between machines. On almost every modern computer `int` and `float` are 4 bytes and `double` is 8. The strictly correct format for `sizeof` is `%zu`.' },
    ]},
    { h: 'Type conversion', items: [
      'C converts between number types in two ways. **Implicit** conversion happens on its own, for example when you store `9.8` in an `int` (the decimals are cut off). **Explicit** conversion, or **casting**, is when you write the type in brackets: `(float) 7`.',
      { code: c`
#include <stdio.h>

int main() {
    int num1 = 9.8;              // implicit: becomes 9
    float intdiv = 7 / 6;        // int / int is done first: 1
    float div = 7 / 6.0;         // one side is a decimal: 1.166667
    float div1 = (float) 7 / 6;  // cast first: 1.166667
    int sum2 = (int) 56.67;      // explicit: 56

    printf("num1 : %d\n", num1);
    printf("int-div : %f\n", intdiv);
    printf("div : %f\n", div);
    printf("div1 : %f\n", div1);
    printf("sum2 : %d\n", sum2);
    return 0;
}`, label: 'type-conversion.c, tidied' },
      { title: 'The rule to remember', note: '**int divided by int is an int.** `7 / 6` is `1`, even if you store it in a `float`. Make one side a decimal, or cast it, to get `1.166667`.' },
    ]},
  ],
  terms: [
    ['Variable', 'A named place in memory that holds a value of one fixed type.'],
    ['Declaration', 'Telling C a variable\'s name and type: `int age;`'],
    ['Initialisation', 'Giving a variable its first value: `age = 45;` or `int age = 45;`'],
    ['Data type', 'What kind of value a variable holds, such as `int`, `float`, `double` or `char`.'],
    ['Format specifier', 'A placeholder like `%d` or `%f` that tells printf and scanf the type of a value.'],
    ['ASCII', 'The table that gives each character a number. \'A\' is 65, \'a\' is 97.'],
    ['const', 'A modifier that makes a variable read-only after it is initialised.'],
    ['sizeof', 'An operator that gives the size of a type or variable in bytes.'],
    ['Implicit conversion', 'A type change C does on its own, such as dropping the decimals when a decimal goes into an int.'],
    ['Type casting', 'An explicit conversion you write, such as `(float) 7`.'],
  ],
  quiz: [
    { q: 'What does this print?', code: c`
float x = 7 / 2;
printf("%.1f", x);`, o: ['3.0', '3.5', '3', '4.0'], a: 0, why: '`7 / 2` is int division, so it is `3` before it is stored in `x`.' },
    { q: 'What does this print?', code: c`printf("%.2f", 8.919);`, o: ['8.92', '8.91', '8.919', '8.9'], a: 0, why: '`%.2f` rounds to two decimal places.' },
    { q: 'Which format specifier prints a char?', o: ['%c', '%s', '%ch', '%d'], a: 0, why: '`%d` would print its ASCII number instead.' },
    { q: 'What does this print?', code: c`
char g = 'A';
printf("%d", g);`, o: ['65', 'A', '97', 'An error'], a: 0 },
    { q: 'What happens here?', code: c`
const int MAX = 10;
MAX = 20;`, o: ['A compile error', 'MAX becomes 20', 'MAX stays 10 with no message', 'MAX becomes 30'], a: 0 },
    { q: 'Which type keeps about 15 digits of precision?', o: ['double', 'float', 'int', 'char'], a: 0 },
  ],
  tasks: [
    { t: 'Store your age (21) in an `int` and your CGPA (8.75) in a `float`, then print them exactly as below. The CGPA needs two decimal places.', start: c`
#include <stdio.h>

int main() {

    return 0;
}`, expect: c`
age : 21
cgpa : 8.75`, sol: c`
#include <stdio.h>

int main() {
    int age = 21;
    float cgpa = 8.75;
    printf("age : %d\n", age);
    printf("cgpa : %.2f", cgpa);
    return 0;
}` },
    { t: 'This prints `average : 2.000000`, but the real average of 7 and 2 is 4.5. Fix it with a cast so it prints `average : 4.500000`.', start: c`
#include <stdio.h>

int main() {
    int total = 9, count = 2;
    float average = total / count;
    printf("average : %f", average);
    return 0;
}`, expect: 'average : 4.500000', hint: 'Cast one side to float before dividing: (float) total / count.', sol: c`
#include <stdio.h>

int main() {
    int total = 9, count = 2;
    float average = (float) total / count;
    printf("average : %f", average);
    return 0;
}` },
  ],
  fileNotes: {
    'constant.c': 'This file has **two** `main` functions, so it won\'t run as it is: a C program can only have one. The second one is meant to show the error you get when you assign to a `const`. Comment out one of them to try each.',
    'more-ways-to-decl-and-init.c': 'This file has two `main` functions, so it won\'t run as it is. Comment out one of them to run the other.',
    'float-data-type.c': 'The last two `printf` lines have no `\\n` between them, so they print on one line.',
  },
},

/* ------------------------------------------------------------------ 03 */
{
  n: '03', slug: 'input-and-output', title: 'Input and output', group: 'Getting started',
  short: 'printf to show values, scanf to read them, and why scanf needs &.',
  lede: 'printf writes to the screen and scanf reads what the user types. Both use the same format specifiers.',
  sections: [
    { h: 'printf with values', items: [
      'Each format specifier in the string is replaced, in order, by the values after it.',
      { code: c`
#include <stdio.h>

int main() {
    int age = 21;
    char grade = 'A';
    float cgpa = 8.91;
    printf("age %d, grade %c, cgpa %.2f\n", age, grade, cgpa);
    printf("%d + %d = %d\n", 2, 3, 2 + 3);
    printf("100%% done\n");   // %% prints one %
    return 0;
}` },
      { title: 'Width and alignment', note: '`%5d` pads a number to 5 characters on the left, `%-5d` on the right. Handy for tables: `printf("|%5d|%-5d|", 42, 42)` prints `|   42|42   |`.' },
    ]},
    { h: 'Reading input with scanf', items: [
      '`scanf` reads typed input into variables. Give it the format and the **address** of each variable, which you get with `&`.',
      'In Cstep, type the input in the **Input** box under the code before you press Run. Change the numbers below and run it again.',
      { code: c`
#include <stdio.h>

int main() {
    int age;
    float cgpa;
    printf("enter your age : ");
    scanf("%d", &age);
    printf("enter your cgpa : ");
    scanf("%f", &cgpa);
    printf("\nyou are %d and your cgpa is %.2f\n", age, cgpa);
    return 0;
}`, input: '21 8.91' },
      { sheet: 'scanf formats', table: { head: ['Type', 'scanf format', 'Example'], rows: [
        ['`int`', '`%d`', '`scanf("%d", &age);`'],
        ['`float`', '`%f`', '`scanf("%f", &cgpa);`'],
        ['`double`', '`%lf`', '`scanf("%lf", &balance);`'],
        ['`char`', '`" %c"` (with a space)', '`scanf(" %c", &grade);`'],
        ['A word (string)', '`%s`, no `&`', '`scanf("%s", name);`'],
      ]}},
    ]},
    { h: 'Why the & and the space?', items: [
      '`&age` means "the address of age". `scanf` needs to know **where** to put the value, not what is in the box now. Forgetting the `&` is the most common scanf bug: the program crashes or silently stores nothing.',
      'When you press Enter after a number, the newline stays waiting in the input. `%c` would read that newline as the character. A space before it, `" %c"`, skips any spaces and newlines first.',
      { code: c`
#include <stdio.h>

int main() {
    int age;
    char grade;
    scanf("%d", &age);
    scanf(" %c", &grade);   // the space skips the Enter after the age
    printf("age %d, grade %c\n", age, grade);
    return 0;
}`, input: '21\nS' },
      { title: 'Several at once', note: '`scanf("%d %d", &a, &b);` reads two numbers. The user can separate them with spaces or new lines.' },
    ]},
  ],
  terms: [
    ['printf', 'Prints formatted text: `printf(format, values...)`.'],
    ['scanf', 'Reads formatted input into variables: `scanf(format, &variables...)`.'],
    ['Address-of operator (&)', 'Gives the memory address of a variable, so scanf can store a value there.'],
    ['Standard input', 'Where a program reads typed input from. In Cstep, the Input box.'],
    ['%%', 'Prints a single percent sign in printf.'],
  ],
  quiz: [
    { q: 'Why does scanf need `&age` and not `age`?', o: ['It needs the address of age to store the value there', '& makes the number positive', 'It converts the input to an int', 'It is optional decoration'], a: 0 },
    { q: 'Which format reads a double with scanf?', o: ['%lf', '%f', '%d', '%db'], a: 0, why: 'In printf, `%f` works for both float and double, but scanf needs `%lf` for a double.' },
    { q: 'What does this print?', code: c`printf("%d%%", 50);`, o: ['50%', '50%%', '50', 'An error'], a: 0 },
    { q: 'Why write `scanf(" %c", &ch)` with a space?', o: ['To skip the leftover newline before reading the character', 'To read a space character', 'To print a space', 'It makes no difference'], a: 0 },
  ],
  tasks: [
    { t: 'Read two whole numbers and print their sum in the format shown. The input box already holds `12 30`.', input: '12 30', start: c`
#include <stdio.h>

int main() {
    int a, b;
    // read a and b, then print the sum

    return 0;
}`, expect: 'sum : 42', hint: 'scanf("%d %d", &a, &b); then printf("sum : %d", a + b);', sol: c`
#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("sum : %d", a + b);
    return 0;
}` },
  ],
  inputs: {
    'user-input-using-scanf.c': '21\nS\n8.91\n4500.75\n1234 5678',
    'try-it-out-scanf.c': 'A',
  },
},

/* ------------------------------------------------------------------ 04 */
{
  n: '04', slug: 'operators', title: 'Operators', group: 'Operators and decisions',
  short: 'Arithmetic, assignment, comparison, logical, ++ and --, and the ternary operator.',
  lede: 'Operators work on values, called operands. C has operators for maths, for comparing, for combining true and false, and a shortcut for choosing between two values.',
  sections: [
    { h: 'Arithmetic', items: [
      { sheet: 'Arithmetic', table: { head: ['Operator', 'Name', 'Example', 'Result'], rows: [
        ['`+`', 'Add', '`7 + 2`', '`9`'],
        ['`-`', 'Subtract', '`7 - 2`', '`5`'],
        ['`*`', 'Multiply', '`7 * 2`', '`14`'],
        ['`/`', 'Divide', '`7 / 2`', '`3` (int / int)'],
        ['`/`', 'Divide', '`7 / 2.0`', '`3.5`'],
        ['`%`', 'Remainder (modulus)', '`7 % 2`', '`1`'],
      ]}},
      { code: c`
#include <stdio.h>

int main() {
    int myAge = 15, myDadAge = 35;
    printf("sum : %d\n", myAge + myDadAge);
    printf("sub : %d\n", myAge - myDadAge);
    printf("prod : %d\n", myAge * myDadAge);
    printf("int div : %d\n", myAge / myDadAge);
    printf("real div : %f\n", (float) myAge / myDadAge);
    printf("5 %% 2 : %d\n", 5 % 2);
    return 0;
}` },
      { title: 'Good to know', note: '`%` only works on whole numbers. It is how you test divisibility: `n % 2 == 0` means n is even.' },
    ]},
    { h: 'Assignment', items: [
      { sheet: 'Assignment', table: { head: ['Operator', 'Example', 'Same as'], rows: [
        ['`=`', '`x = 5`', 'store 5 in x'],
        ['`+=`', '`x += 5`', '`x = x + 5`'],
        ['`-=`', '`x -= 5`', '`x = x - 5`'],
        ['`*=`', '`x *= 5`', '`x = x * 5`'],
        ['`/=`', '`x /= 5`', '`x = x / 5`'],
        ['`%=`', '`x %= 5`', '`x = x % 5`'],
      ]}},
      { code: c`
#include <stdio.h>

int main() {
    int age = 20;
    age += 5;   printf("after += 5 : %d\n", age);
    age -= 5;   printf("after -= 5 : %d\n", age);
    age *= 5;   printf("after *= 5 : %d\n", age);
    age /= 5;   printf("after /= 5 : %d\n", age);
    return 0;
}` },
    ]},
    { h: 'Increment and decrement', items: [
      '`++` adds one and `--` takes one away. Where you put them matters when the value is used in the same line.',
      { code: c`
#include <stdio.h>

int main() {
    int age = 21;
    printf("pre : %d\n", ++age);    // add first, then use: 22
    printf("post : %d\n", age++);   // use first (22), then add
    printf("now : %d\n", age);      // 23
    return 0;
}` },
      { table: { head: ['Form', 'Name', 'Does'], rows: [
        ['`++x`', 'Pre-increment', 'Adds 1, then gives the new value'],
        ['`x++`', 'Post-increment', 'Gives the old value, then adds 1'],
        ['`--x`', 'Pre-decrement', 'Takes 1 away, then gives the new value'],
        ['`x--`', 'Post-decrement', 'Gives the old value, then takes 1 away'],
      ]}},
    ]},
    { h: 'Comparison', items: [
      'A comparison gives `1` when it is true and `0` when it is false.',
      { sheet: 'Comparison', table: { head: ['Operator', 'Means', 'Example', 'Result'], rows: [
        ['`==`', 'Equal to', '`5 == 5`', '`1`'],
        ['`!=`', 'Not equal to', '`5 != 5`', '`0`'],
        ['`>`', 'Greater than', '`24 > 18`', '`1`'],
        ['`<`', 'Less than', '`24 < 18`', '`0`'],
        ['`>=`', 'Greater than or equal to', '`18 >= 18`', '`1`'],
        ['`<=`', 'Less than or equal to', '`45 <= 56`', '`1`'],
      ]}},
      { code: c`
#include <stdio.h>
#include <stdbool.h>

int main() {
    int age = 24, legalAge = 18;
    bool isAdult = age > legalAge;
    printf("age > legalAge : %d\n", age > legalAge);
    printf("isAdult : %d\n", isAdult);
    printf("45 >= 56 : %d\n", 45 >= 56);
    return 0;
}` },
      { title: 'Common mix-up', note: '`=` stores a value, `==` compares. `if (x = 5)` stores 5 in x and is always true, which is a classic bug.' },
    ]},
    { h: 'Logical operators', items: [
      { sheet: 'Logical', table: { head: ['Operator', 'Name', 'True when', 'Example', 'Result'], rows: [
        ['`&&`', 'AND', 'both sides are true', '`1 && 0`', '`0`'],
        ['`||`', 'OR', 'at least one side is true', '`1 || 0`', '`1`'],
        ['`!`', 'NOT', 'the value is false', '`!0`', '`1`'],
      ]}},
      { code: c`
#include <stdio.h>
#include <stdbool.h>

int main() {
    int age;
    char gender;
    scanf("%d %c", &age, &gender);
    bool isMan = age >= 18 && gender == 'M';
    bool isWoman = age >= 18 && gender == 'F';
    printf("man? %d\n", isMan);
    printf("woman? %d\n", isWoman);
    printf("!(true && false) : %d\n", !(true && false));
    return 0;
}`, input: '21 F' },
    ]},
    { h: 'The ternary operator', items: [
      '`condition ? a : b` gives `a` when the condition is true and `b` when it is false. It is a one-line if-else.',
      { code: c`
#include <stdio.h>

int main() {
    int num;
    scanf("%d", &num);
    printf("%d is %s\n", num, num % 2 == 0 ? "even" : "odd");
    int bigger = num > 10 ? num : 10;
    printf("bigger of %d and 10 : %d\n", num, bigger);
    return 0;
}`, input: '7' },
    ]},
  ],
  terms: [
    ['Operator', 'A symbol that does something with values, such as `+` or `==`.'],
    ['Operand', 'A value an operator works on. In `5 + 2`, 5 and 2 are the operands.'],
    ['Modulus (%)', 'The remainder after whole-number division. `7 % 2` is 1.'],
    ['Compound assignment', 'An operator like `+=` that updates a variable using its current value.'],
    ['Pre-increment', '`++x`: adds 1, then uses the new value.'],
    ['Post-increment', '`x++`: uses the current value, then adds 1.'],
    ['Comparison operator', 'Compares two values and gives 1 (true) or 0 (false).'],
    ['Logical operator', '`&&`, `||` or `!`: combines or flips true and false.'],
    ['Ternary operator', '`condition ? a : b`, the only operator with three operands.'],
  ],
  quiz: [
    { q: 'What does this print?', code: c`printf("%d", 17 % 5);`, o: ['2', '3', '3.4', '12'], a: 0 },
    { q: 'What does this print?', code: c`printf("%d", 17 / 5);`, o: ['3', '3.4', '2', '4'], a: 0, why: 'int / int drops the decimal part.' },
    { q: 'What does this print?', code: c`
int x = 5;
printf("%d ", x++);
printf("%d", x);`, o: ['5 6', '6 6', '5 5', '6 7'], a: 0, why: '`x++` gives the old value 5, then x becomes 6.' },
    { q: 'What does this print?', code: c`
int age = 56;
age *= 2;
printf("%d", age);`, o: ['112', '58', '56', '28'], a: 0 },
    { q: 'What is `(5 > 3) && (2 > 4)`?', o: ['0', '1', '2', 'An error'], a: 0, why: 'The right side is false, so AND is false: 0.' },
    { q: 'What does this print?', code: c`
int n = 4;
printf("%s", n > 3 ? "big" : "small");`, o: ['big', 'small', '1', 'n > 3'], a: 0 },
  ],
  tasks: [
    { t: 'For `a = 17` and `b = 5`, print the quotient and the remainder exactly as shown.', start: c`
#include <stdio.h>

int main() {
    int a = 17, b = 5;

    return 0;
}`, expect: c`
quotient : 3
remainder : 2`, sol: c`
#include <stdio.h>

int main() {
    int a = 17, b = 5;
    printf("quotient : %d\n", a / b);
    printf("remainder : %d", a % b);
    return 0;
}` },
    { t: 'Read one number and use the ternary operator to print whether it is even or odd, in the form `7 is odd`.', input: '7', start: c`
#include <stdio.h>

int main() {
    int num;
    scanf("%d", &num);

    return 0;
}`, expect: '7 is odd', sol: c`
#include <stdio.h>

int main() {
    int num;
    scanf("%d", &num);
    printf("%d is %s", num, num % 2 == 0 ? "even" : "odd");
    return 0;
}` },
  ],
  inputs: {
    'logical-operators.c': '21\nM',
    'ternary-operator-optimized.c': '1900',
    'ternary-operator.c': '2024',
  },
  fileNotes: {
    'ternary-operator-optimized.c': 'Look at `year%40==0`: it should be `year%4==0`. With 40, a leap year like 2024 is reported as not a leap year. Try 2024, then fix it.',
    'comparison-operator.c': '`isAdult` is declared three times. A real C compiler (gcc) stops with "redefinition of isAdult". Keep only the last line, `bool isAdult = age > legalAge;`.',
    'arithmetic-operators.c': '`div` is a `float`, so it only holds about 7 correct digits. `%.15lf` prints 15 digits, but the last ones are noise. Make `div` a `double` to get them all right.',
  },
},

/* ------------------------------------------------------------------ 05 */
{
  n: '05', slug: 'conditionals', title: 'Conditionals', group: 'Operators and decisions',
  short: 'if, else if, else, nesting, and switch with break.',
  lede: 'Conditionals let a program choose. C checks a condition; any non-zero value counts as true, and 0 is false.',
  sections: [
    { h: 'if and else', items: [
      { code: c`
#include <stdio.h>

int main() {
    int age;
    scanf("%d", &age);
    if (age >= 18) {
        printf("you are an adult.");
    } else {
        printf("you are not an adult.");
    }
    return 0;
}`, input: '20' },
      'Change the input to 15 and run it again. Only one of the two blocks ever runs.',
      { title: 'Braces', note: 'If a block has only one statement you can leave out the `{ }`, as in `pos-neg-zero-if-else.c`. It is safer to always write them: adding a second line later without braces is a common bug.' },
    ]},
    { h: 'else if ladders', items: [
      'Conditions are checked from the top. The first true one wins and the rest are skipped, so the **order** matters.',
      { code: c`
#include <stdio.h>

int main() {
    int num;
    scanf("%d", &num);
    if (num > 0) {
        printf("%d is positive.", num);
    } else if (num < 0) {
        printf("%d is negative.", num);
    } else {
        printf("%d is zero.", num);
    }
    return 0;
}`, input: '-4' },
      'A year is a leap year when it is divisible by 400, or divisible by 4 but not by 100. One condition says it all:',
      { code: c`
#include <stdio.h>

int main() {
    int year;
    scanf("%d", &year);
    if (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) {
        printf("%d is a leap year", year);
    } else {
        printf("%d is not a leap year", year);
    }
    return 0;
}`, input: '1900', label: 'try-it-out-leap-year-or-not.c' },
    ]},
    { h: 'Nested if', items: [
      'An `if` can sit inside another. Indent each level so you can see which `else` belongs to which `if`.',
      { code: c`
#include <stdio.h>

int main() {
    int age;
    char gender;
    scanf("%d %c", &age, &gender);
    if (age >= 18) {
        if (gender == 'M') printf("you are a man.");
        else printf("you are a woman.");
    } else {
        if (gender == 'M') printf("you are a boy.");
        else printf("you are a girl.");
    }
    return 0;
}`, input: '12 F' },
    ]},
    { h: 'switch', items: [
      '`switch` compares one value against a list of `case` labels. Each case usually ends with `break`; without it, C keeps running into the next case. `default` runs when nothing matches.',
      { code: c`
#include <stdio.h>

int main() {
    char op;
    int a, b;
    scanf(" %c %d %d", &op, &a, &b);
    switch (op) {
        case '+': printf("answer : %d", a + b); break;
        case '-': printf("answer : %d", a - b); break;
        case '*': printf("answer : %d", a * b); break;
        case '/': printf("answer : %.2f", (float) a / b); break;
        default:  printf("invalid operation.");
    }
    return 0;
}`, input: '/ 7 2' },
      { title: 'Fall-through', note: 'Remove one `break` above and run `+ 7 2`: both the + and the - lines print. That is called **fall-through**.' },
      { sheet: 'if or switch?', table: { head: ['Use', 'When'], rows: [
        ['`if / else if`', 'Ranges and mixed conditions: `age >= 18`, `x > 0 && y > 0`'],
        ['`switch`', 'One `int` or `char` compared with exact values: `case 1:`, `case \'+\':`'],
      ]}},
    ]},
  ],
  terms: [
    ['Condition', 'An expression C checks for true (non-zero) or false (0).'],
    ['if statement', 'Runs a block only when its condition is true.'],
    ['else if', 'Checks another condition when the ones above were false.'],
    ['Nested if', 'An if statement inside another if or else block.'],
    ['switch', 'Picks a case by comparing one value with constant labels.'],
    ['break', 'Leaves a switch (or a loop) straight away.'],
    ['Fall-through', 'When a case has no break, so the next case runs too.'],
    ['default', 'The switch branch that runs when no case matches.'],
  ],
  quiz: [
    { q: 'What does this print?', code: c`
int x = 0;
if (x) printf("yes");
else printf("no");`, o: ['no', 'yes', 'yesno', 'Nothing'], a: 0, why: '0 counts as false.' },
    { q: 'What does this print for n = 15?', code: c`
if (n > 10) printf("A");
else if (n > 5) printf("B");
else printf("C");`, o: ['A', 'AB', 'B', 'ABC'], a: 0, why: 'The first true condition wins; the rest are skipped.' },
    { q: 'What does this print?', code: c`
int n = 1;
switch (n) {
    case 1: printf("one ");
    case 2: printf("two ");
    default: printf("other");
}`, o: ['one two other', 'one', 'one two', 'other'], a: 0, why: 'There is no break, so it falls through every case below.' },
    { q: 'Is 1900 a leap year?', o: ['No: it divides by 100 but not by 400', 'Yes: it divides by 4', 'Yes: it divides by 100', 'No: it doesn\'t divide by 4'], a: 0 },
    { q: 'Which can a switch case label NOT be?', o: ['A range like 1 to 5', 'An int like 3', 'A char like \'+\'', 'A negative int like -1'], a: 0 },
  ],
  tasks: [
    { t: 'Read a number and print `positive`, `negative` or `zero`.', input: '-8', start: c`
#include <stdio.h>

int main() {
    int num;
    scanf("%d", &num);

    return 0;
}`, expect: 'negative', sol: c`
#include <stdio.h>

int main() {
    int num;
    scanf("%d", &num);
    if (num > 0) printf("positive");
    else if (num < 0) printf("negative");
    else printf("zero");
    return 0;
}` },
    { t: 'Read a digit from 1 to 3 and use `switch` to print it as a word. Anything else prints `invalid input.`', input: '2', start: c`
#include <stdio.h>

int main() {
    int num;
    scanf("%d", &num);

    return 0;
}`, expect: 'two', sol: c`
#include <stdio.h>

int main() {
    int num;
    scanf("%d", &num);
    switch (num) {
        case 1: printf("one"); break;
        case 2: printf("two"); break;
        case 3: printf("three"); break;
        default: printf("invalid input.");
    }
    return 0;
}` },
  ],
  inputs: {
    'else-if-statement.c': '1900',
    'greater-of-two-numbers.c': '12 7',
    'if-else-statement.c': '20',
    'nested-if-else-statement.c': '20\nF',
    'odd-or-even-num.c': '7',
    'one-to-nine-alphabet-conversion-switch-case.c': '5',
    'pos-neg-zero-if-else-cond.c': '-4',
    'pos-neg-zero-if-else.c': '0',
    'switch-statement.c': '+\n12 7',
    'try-it-out-leap-year-or-not.c': '1900',
    'try-it-out-leap-year.c': '2024',
    'vowel-or-consonant.c': 'e',
    'vowel-single-if-statement.c': 'k',
  },
  fileNotes: {
    'else-if-statement.c': 'Run it with 1900: it says leap year, but 1900 isn\'t one. `year%4==0` is checked before `year%100==0`, so the 100 rule is never reached. Compare with `try-it-out-leap-year-or-not.c`.',
    'switch-statement.c': 'The `/` case prints `num1/num2` with `%.2f`. Both are ints, so the result is an int, and `%f` with an int prints garbage in real C. Use `(float) num1 / num2`.',
    'one-to-nine-alphabet-conversion-switch-case.c': 'This file has two `main` functions, so it won\'t run as it is. Comment out one of them to run the other.',
  },
},

/* ------------------------------------------------------------------ 06 */
{
  n: '06', slug: 'loops', title: 'Loops', group: 'Loops',
  short: 'while, do-while and for loops, break, continue and nested loops.',
  lede: 'A loop repeats a block while a condition stays true. Every loop needs three things: a starting value, a condition, and a step that moves towards the end.',
  sections: [
    { h: 'while', items: [
      'A `while` loop checks its condition **before** each run, so it may run zero times. It is an **entry-controlled** loop.',
      { code: c`
#include <stdio.h>

int main() {
    int i = 1;          // start
    while (i <= 5) {    // condition
        printf("%d ", i);
        i++;            // step
    }
    return 0;
}` },
      { title: 'Infinite loops', note: 'Forget the `i++` and the condition never becomes false. Cstep stops any program after 5 seconds, so you can try it safely.' },
    ]},
    { h: 'do-while', items: [
      'A `do-while` loop runs the body first and checks afterwards, so it always runs **at least once**. It is an **exit-controlled** loop. Note the semicolon after `while (...)`.',
      { code: c`
#include <stdio.h>

int main() {
    int n = 0;
    do {
        printf("hi hi hi!\n");
        n--;
    } while (n > 0);   // false straight away, but the body already ran once
    return 0;
}` },
      'That makes it a natural fit for "keep asking until...":',
      { code: c`
#include <stdio.h>

int main() {
    int sum = 0, num;
    do {
        scanf("%d", &num);
        if (num > 0) sum += num;
    } while (num > 0);
    printf("total sum : %d", sum);
    return 0;
}`, input: '5 3 8 0', label: 'do-while-positive-sum.c' },
    ]},
    { h: 'for', items: [
      'A `for` loop puts the start, the condition and the step on one line. Use it when you know how many times to repeat.',
      { code: c`
#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        printf("%d ", i);
    }
    printf("\n");
    for (int i = 10; i >= 1; i--) {   // counting down
        printf("%d ", i);
    }
    printf("\n");
    int sum = 0;
    for (int i = 0; i <= 10; i++) sum += i;
    printf("total sum : %d", sum);
    return 0;
}` },
      { sheet: 'Loops', table: { head: ['Loop', 'Checks', 'Runs at least once?', 'Good for'], rows: [
        ['`while (c) { }`', 'Before each run', 'No', 'Repeating until something happens'],
        ['`do { } while (c);`', 'After each run', 'Yes', 'Menus, asking until the input is valid'],
        ['`for (start; c; step) { }`', 'Before each run', 'No', 'Counting a known number of times'],
      ]}},
    ]},
    { h: 'break and continue', items: [
      '`break` leaves the loop straight away. `continue` skips the rest of this run and goes on with the next.',
      { code: c`
#include <stdio.h>

int main() {
    for (int i = 1; i <= 20; i++) {
        if (i % 5 == 0) break;      // stop at the first multiple of 5
        printf("%d ", i);
    }
    printf("\n");
    for (int i = 1; i <= 20; i++) {
        if (i % 5 == 0) continue;   // skip multiples of 5
        printf("%d ", i);
    }
    return 0;
}` },
    ]},
    { h: 'Nested loops', items: [
      'A loop inside a loop: the inner loop runs completely for every single run of the outer one. The outer loop usually picks the row, the inner one the column.',
      { code: c`
#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        for (int j = 1; j <= i; j++) {
            printf("* ");
        }
        printf("\n");
    }
    return 0;
}`, label: 'Star triangle' },
    ]},
  ],
  terms: [
    ['Loop', 'A block of code that repeats while a condition is true.'],
    ['Iteration', 'One run through the body of a loop.'],
    ['Entry-controlled loop', 'Checks the condition before the body: `while` and `for`.'],
    ['Exit-controlled loop', 'Checks the condition after the body, so it runs at least once: `do-while`.'],
    ['Loop variable', 'The counter that controls a loop, often `i` or `j`.'],
    ['Infinite loop', 'A loop whose condition never becomes false.'],
    ['break', 'Leaves the loop immediately.'],
    ['continue', 'Skips the rest of the current iteration and starts the next one.'],
    ['Nested loop', 'A loop inside another loop.'],
  ],
  quiz: [
    { q: 'What does this print?', code: c`
for (int i = 0; i < 3; i++) printf("%d", i);`, o: ['012', '0123', '123', '111'], a: 0 },
    { q: 'How many times does the body run?', code: c`
int n = 0;
do { n--; } while (n > 0);`, o: ['Once', 'Never', 'Forever', 'Twice'], a: 0, why: 'A do-while always runs once before it checks.' },
    { q: 'What does this print?', code: c`
for (int i = 1; i <= 5; i++) {
    if (i == 3) continue;
    printf("%d", i);
}`, o: ['1245', '12', '12345', '345'], a: 0 },
    { q: 'What does this print?', code: c`
for (int i = 1; i <= 5; i++) {
    if (i == 3) break;
    printf("%d", i);
}`, o: ['12', '1245', '123', '345'], a: 0 },
    { q: 'How many stars does this print?', code: c`
for (int i = 0; i < 3; i++)
    for (int j = 0; j < 4; j++)
        printf("*");`, o: ['12', '7', '4', '3'], a: 0, why: 'The inner loop runs 4 times for each of the 3 outer runs.' },
  ],
  tasks: [
    { t: 'Print the 5 times table, from `5 x 1 = 5` to `5 x 5 = 25`, one per line.', start: c`
#include <stdio.h>

int main() {

    return 0;
}`, expect: c`
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25`, sol: c`
#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        printf("%d x %d = %d\n", 5, i, 5 * i);
    }
    return 0;
}` },
    { t: 'Print this upside-down triangle of stars with nested loops. Each star is followed by a space.', start: c`
#include <stdio.h>

int main() {

    return 0;
}`, expect: c`
* * * *
* * *
* *
*`, hint: 'The outer loop counts the rows, the inner loop prints one star fewer each time.', sol: c`
#include <stdio.h>

int main() {
    for (int i = 4; i >= 1; i--) {
        for (int j = 1; j <= i; j++) {
            printf("* ");
        }
        printf("\n");
    }
    return 0;
}` },
  ],
  inputs: {
    'do-while-positive-sum.c': '5\n3\n8\n0',
    'try-it-out-while-loop.c': '9',
    'while-loop-practice.c': '5',
    'while-loop-tutorial.c': '4',
  },
  fileNotes: {
    'continue-statement.c': 'The `continue;` line is commented out, so every number from 1 to 20 prints. Take away the `//` and run it again: the multiples of 5 disappear.',
  },
},

/* ------------------------------------------------------------------ 07 */
{
  n: '07', slug: 'practice-problems', title: 'Practice problems', group: 'Loops',
  short: 'Digits, reversing, palindromes and factorials: the loop classics.',
  lede: 'Most number puzzles use the same two moves: n % 10 gives the last digit, and n / 10 removes it. Put them in a loop and you can take any number apart.',
  sections: [
    { h: 'Taking a number apart', items: [
      { table: { head: ['n', 'n % 10 (last digit)', 'n / 10 (what\'s left)'], rows: [
        ['`435`', '`5`', '`43`'],
        ['`43`', '`3`', '`4`'],
        ['`4`', '`4`', '`0`, so stop'],
      ]}},
      { code: c`
#include <stdio.h>

int main() {
    int num = 435;
    while (num > 0) {
        printf("last digit %d, left %d\n", num % 10, num / 10);
        num = num / 10;
    }
    return 0;
}` },
    ]},
    { h: 'Counting and adding digits', items: [
      { code: c`
#include <stdio.h>

int main() {
    int num, count = 0, sum = 0;
    scanf("%d", &num);
    int original = num;
    do {
        sum += num % 10;
        count++;
        num /= 10;
    } while (num > 0);
    printf("%d has %d digits that add up to %d", original, count, sum);
    return 0;
}`, input: '4356' },
      { title: 'Edge case', note: 'With a `while (num > 0)` loop, the number 0 has "zero digits". A `do-while` always counts at least one, which gives the right answer for 0. That is what `number-of-digits-with-edge-case.c` fixes.' },
    ]},
    { h: 'Reversing a number and palindromes', items: [
      'To reverse, take the last digit off `num` and put it on the end of `rev`: `rev = rev * 10 + digit`. A **palindrome** reads the same both ways, so it equals its reverse.',
      { code: c`
#include <stdio.h>

int main() {
    int num, rev = 0;
    scanf("%d", &num);
    int original = num;
    while (num > 0) {
        rev = rev * 10 + num % 10;
        num /= 10;
    }
    printf("reversed : %d\n", rev);
    if (original == rev) printf("It is a palindrome.");
    else printf("It is not a palindrome.");
    return 0;
}`, input: '121' },
      { table: { head: ['num', 'digit', 'rev = rev * 10 + digit'], rows: [
        ['`123`', '`3`', '`0 * 10 + 3 = 3`'],
        ['`12`', '`2`', '`3 * 10 + 2 = 32`'],
        ['`1`', '`1`', '`32 * 10 + 1 = 321`'],
      ]}},
      { title: 'Save the original', note: 'The loop destroys `num`, so copy it first if you need it afterwards.' },
    ]},
    { h: 'Factorial', items: [
      'n! means 1 × 2 × … × n. Start the product at **1**, not 0, or everything stays 0.',
      { code: c`
#include <stdio.h>

int main() {
    int n, fact = 1;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) fact *= i;
    printf("%d! = %d", n, fact);
    return 0;
}`, input: '5' },
      { title: 'Watch out', note: 'An `int` overflows after 12!, which is 479,001,600. 13! is already too big.' },
    ]},
  ],
  terms: [
    ['n % 10', 'The last digit of a whole number n.'],
    ['n / 10', 'n with its last digit removed (int division).'],
    ['Palindrome', 'A number or word that reads the same backwards, such as 121.'],
    ['Factorial', 'n! = 1 × 2 × … × n. 5! is 120.'],
    ['Accumulator', 'A variable that collects a running total or product, such as `sum` or `fact`.'],
    ['Edge case', 'An unusual input, such as 0 or a negative number, that needs extra care.'],
    ['Overflow', 'When a result is too big for its type and wraps around to a wrong value.'],
  ],
  quiz: [
    { q: 'What is 4356 % 10?', o: ['6', '435', '4', '43.56'], a: 0 },
    { q: 'What is 4356 / 10 in C?', o: ['435', '435.6', '6', '436'], a: 0 },
    { q: 'Why does fact start at 1?', o: ['Multiplying by 0 would keep it 0', 'Factorials start at 1', 'Because of int division', 'It could start at 0 too'], a: 0 },
    { q: 'After this loop, what is rev?', code: c`
int num = 120, rev = 0;
while (num > 0) {
    rev = rev * 10 + num % 10;
    num /= 10;
}`, o: ['21', '021', '120', '12'], a: 0, why: 'The leading 0 of 021 vanishes: it is just the number 21.' },
  ],
  tasks: [
    { t: 'Read a number and print the sum of its digits in the format shown.', input: '1234', start: c`
#include <stdio.h>

int main() {
    int num;
    scanf("%d", &num);

    return 0;
}`, expect: 'sum of digits : 10', sol: c`
#include <stdio.h>

int main() {
    int num, sum = 0;
    scanf("%d", &num);
    while (num > 0) {
        sum += num % 10;
        num /= 10;
    }
    printf("sum of digits : %d", sum);
    return 0;
}` },
    { t: 'Read a number and print its factorial as `5! = 120`.', input: '5', start: c`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    return 0;
}`, expect: '5! = 120', sol: c`
#include <stdio.h>

int main() {
    int n, fact = 1;
    scanf("%d", &n);
    for (int i = 2; i <= n; i++) fact *= i;
    printf("%d! = %d", n, fact);
    return 0;
}` },
  ],
  inputs: {
    'do-while-number-of-digits.c': '4356',
    'factorial-practice.c': '5',
    'factorial-reverse-while-loop.c': '5',
    'factorial.c': '5',
    'number-of-digits-do-while.c': '0',
    'palindrome-practice.c': '121',
    'reverse-a-number-practice.c': '1234',
  },
  fileNotes: {
    'reverse-a-number-practice.c': '`rev` is never given a starting value, so `rev * 10` uses garbage. Run it to see the error, then change the first line to `int n, rem, rev = 0;`.',
    'sum-of-digits-practice.c': 'It prints `sum of the digits of 0`: by the time the loop ends, `num` has been divided down to 0. Save the original in another variable first.',
  },
},

/* ------------------------------------------------------------------ 08 */
{
  n: '08', slug: 'arrays', title: 'Arrays', group: 'Arrays and strings',
  short: 'Many values of one type under one name, zero-based indexes and array length.',
  lede: 'An array stores many values of the same type side by side in memory. Instead of age1, age2 … age100, you write ages[0] to ages[99].',
  sections: [
    { h: 'Declaring and indexing', items: [
      'Indexes start at **0**, so an array of 5 elements runs from `[0]` to `[4]`.',
      { code: c`
#include <stdio.h>

int main() {
    int ages[] = {18, 45, 56, 67, 90};   // size worked out from the list: 5
    printf("first : %d\n", ages[0]);
    printf("last : %d\n", ages[4]);
    ages[4] = 69;                         // change one element
    printf("last now : %d\n", ages[4]);
    int marks[3];                         // size given, values not set yet
    marks[0] = 10; marks[1] = 20; marks[2] = 30;
    printf("marks[1] : %d\n", marks[1]);
    return 0;
}` },
      { title: 'Out of bounds', note: 'C does **not** check indexes. `ages[5]` in a 5-element array reads whatever happens to be next in memory, or crashes. Always keep indexes between 0 and length - 1.' },
    ]},
    { h: 'The length of an array', items: [
      '`sizeof(ages)` is the size of the whole array in bytes. Divide by the size of one element to get how many elements there are.',
      { code: c`
#include <stdio.h>

int main() {
    int ages[] = {1, 2, 3, 4, 5};
    int len = sizeof(ages) / sizeof(ages[0]);
    printf("whole array : %d bytes\n", (int) sizeof(ages));
    printf("one element : %d bytes\n", (int) sizeof(ages[0]));
    printf("length : %d\n", len);
    return 0;
}` },
    ]},
    { h: 'Looping through an array', items: [
      'A `for` loop from 0 to `len - 1` visits every element. Use `len` in the condition rather than typing 5, so the loop still works when the array changes.',
      { code: c`
#include <stdio.h>

int main() {
    int ages[] = {12, 25, 33, 41, 9};
    int len = sizeof(ages) / sizeof(ages[0]);
    int sum = 0;
    for (int i = 0; i < len; i++) {
        printf("ages[%d] : %d\n", i, ages[i]);
        sum += ages[i];
    }
    printf("sum : %d, average : %.1f", sum, (float) sum / len);
    return 0;
}` },
      { sheet: 'Arrays', table: { head: ['Task', 'Code'], rows: [
        ['Declare with values', '`int a[] = {1, 2, 3};`'],
        ['Declare with a size', '`int a[10];`'],
        ['First element', '`a[0]`'],
        ['Last element', '`a[len - 1]`'],
        ['Length', '`sizeof(a) / sizeof(a[0])`'],
        ['Visit every element', '`for (int i = 0; i < len; i++)`'],
      ]}},
    ]},
  ],
  terms: [
    ['Array', 'A fixed number of values of one type stored side by side under one name.'],
    ['Element', 'One value inside an array.'],
    ['Index', 'The position of an element. The first index is 0.'],
    ['Zero-based indexing', 'Counting positions from 0, so the last index is length - 1.'],
    ['Out of bounds', 'Using an index below 0 or at least the length. C doesn\'t stop you.'],
    ['Traversal', 'Visiting every element of an array, usually with a for loop.'],
    ['Derived data type', 'A type built from the basic ones, such as an array of ints.'],
  ],
  quiz: [
    { q: 'What is the index of the last element in `int a[8];`?', o: ['7', '8', '9', '0'], a: 0 },
    { q: 'What does this print?', code: c`
int a[] = {4, 8, 15, 16, 23};
printf("%d", a[2]);`, o: ['15', '8', '16', '2'], a: 0 },
    { q: 'What does `sizeof(a) / sizeof(a[0])` give?', o: ['The number of elements', 'The size in bytes', 'The last element', 'The largest element'], a: 0 },
    { q: 'What happens when you read `a[5]` from a 5-element array?', o: ['Undefined behaviour: garbage or a crash', 'A compile error', 'It returns 0', 'It wraps round to a[0]'], a: 0 },
  ],
  tasks: [
    { t: 'Find the largest value in the array and print it as `max : 91`.', start: c`
#include <stdio.h>

int main() {
    int nums[] = {34, 91, 12, 77, 56};
    int len = sizeof(nums) / sizeof(nums[0]);

    return 0;
}`, expect: 'max : 91', hint: 'Start with max = nums[0], then compare every other element with it.', sol: c`
#include <stdio.h>

int main() {
    int nums[] = {34, 91, 12, 77, 56};
    int len = sizeof(nums) / sizeof(nums[0]);
    int max = nums[0];
    for (int i = 1; i < len; i++) {
        if (nums[i] > max) max = nums[i];
    }
    printf("max : %d", max);
    return 0;
}` },
    { t: 'Print the array backwards on one line, each number followed by a space.', start: c`
#include <stdio.h>

int main() {
    int nums[] = {1, 2, 3, 4, 5};

    return 0;
}`, expect: '5 4 3 2 1', sol: c`
#include <stdio.h>

int main() {
    int nums[] = {1, 2, 3, 4, 5};
    int len = sizeof(nums) / sizeof(nums[0]);
    for (int i = len - 1; i >= 0; i--) printf("%d ", nums[i]);
    return 0;
}` },
  ],
  fileNotes: {
    'average-of-array-elements.c': 'Two bugs that happen to cancel out. The loop adds `i` instead of `ages[i]`, and `i <= len` goes one step too far. With `{1,2,3,4,5}` you still get 15 by luck: change the array to `{10,20,30,40,50}` and the answer is wrong. Use `sum = sum + ages[i]` and `i < len`.',
  },
},

/* ------------------------------------------------------------------ 09 */
{
  n: '09', slug: '2d-arrays', title: '2D arrays', group: 'Arrays and strings',
  short: 'Rows and columns: matrices, their sizes, and nested loops to walk them.',
  lede: 'A 2D array is an array of arrays: a grid with rows and columns. marks[2][5] could hold 5 marks for each of 2 students.',
  sections: [
    { h: 'Rows and columns', items: [
      'The first index is the row, the second the column. Both start at 0, so in `marks[2][5]` the last element is `marks[1][4]`.',
      { code: c`
#include <stdio.h>

int main() {
    int marks[2][5] = {
        {1, 2, 3, 4, 5},    // row 0: student one
        {6, 7, 8, 9, 10}    // row 1: student two
    };
    printf("marks[0][0] : %d\n", marks[0][0]);
    printf("marks[1][1] : %d\n", marks[1][1]);
    printf("marks[1][4] : %d\n", marks[1][4]);
    return 0;
}` },
    ]},
    { h: 'Sizes', items: [
      { code: c`
#include <stdio.h>

int main() {
    int marks[2][5] = {{1, 2, 3, 4, 5}, {6, 7, 8, 9, 10}};
    int total = sizeof(marks) / sizeof(marks[0][0]);
    int rows = sizeof(marks) / sizeof(marks[0]);
    int cols = sizeof(marks[0]) / sizeof(marks[0][0]);
    printf("elements : %d, rows : %d, columns : %d", total, rows, cols);
    return 0;
}` },
      { sheet: '2D arrays', table: { head: ['Want', 'Code'], rows: [
        ['Number of rows', '`sizeof(m) / sizeof(m[0])`'],
        ['Number of columns', '`sizeof(m[0]) / sizeof(m[0][0])`'],
        ['All elements', '`sizeof(m) / sizeof(m[0][0])`'],
        ['Walk the grid', '`for i over rows { for j over cols { m[i][j] } }`'],
      ]}},
    ]},
    { h: 'Walking a grid with nested loops', items: [
      'The outer loop picks the row, the inner loop goes along its columns. Print `\\n` after each row to get a grid.',
      { code: c`
#include <stdio.h>

int main() {
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int b[2][3] = {{10, 20, 30}, {40, 50, 60}};
    printf("a + b :\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%4d", a[i][j] + b[i][j]);
        }
        printf("\n");
    }
    return 0;
}`, label: 'Matrix addition' },
      { title: 'Good to know', note: 'Matrix addition and subtraction just combine the elements in the same position, so both matrices must have the same number of rows and columns.' },
    ]},
  ],
  terms: [
    ['2D array', 'An array of arrays, arranged in rows and columns.'],
    ['Row', 'The first index of a 2D array: `m[row][col]`.'],
    ['Column', 'The second index of a 2D array.'],
    ['Matrix', 'A rectangular grid of numbers, stored in C as a 2D array.'],
    ['Matrix addition', 'Adding two matrices of the same shape element by element.'],
  ],
  quiz: [
    { q: 'How many elements does `int m[3][4];` hold?', o: ['12', '7', '34', '4'], a: 0 },
    { q: 'What is the last valid element of `int m[2][5];`?', o: ['m[1][4]', 'm[2][5]', 'm[2][4]', 'm[1][5]'], a: 0 },
    { q: 'What does this print?', code: c`
int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
printf("%d", m[1][0]);`, o: ['4', '2', '1', '5'], a: 0 },
    { q: 'In nested loops over m[i][j], which loop usually picks the row?', o: ['The outer loop (i)', 'The inner loop (j)', 'Either, it never matters', 'Neither'], a: 0 },
  ],
  tasks: [
    { t: 'Print the matrix as a grid, numbers separated by one space, one row per line.', start: c`
#include <stdio.h>

int main() {
    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};

    return 0;
}`, expect: c`
1 2 3
4 5 6
7 8 9`, sol: c`
#include <stdio.h>

int main() {
    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", m[i][j]);
        printf("\n");
    }
    return 0;
}` },
    { t: 'Add up every element of the matrix and print `total : 45`.', start: c`
#include <stdio.h>

int main() {
    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};

    return 0;
}`, expect: 'total : 45', sol: c`
#include <stdio.h>

int main() {
    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    int total = 0;
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++) total += m[i][j];
    printf("total : %d", total);
    return 0;
}` },
  ],
  fileNotes: {
    'traversing-a-2d-array.c': 'Everything in this file is commented out, so there is nothing to run. Remove the `//` from one of the two programs to try it.',
  },
},

/* ------------------------------------------------------------------ 10 */
{
  n: '10', slug: 'strings', title: 'Strings', group: 'Arrays and strings',
  short: 'Strings as char arrays, the \\0 terminator, %s, and string.h functions.',
  lede: 'C has no separate string type. A string is an array of char that ends with the null character \\0, which marks where the text stops.',
  sections: [
    { h: 'A string is a char array', items: [
      'Double quotes create the array and add the `\\0` for you. Written character by character, you must add it yourself.',
      { code: c`
#include <stdio.h>

int main() {
    char greeting[] = "hello";                      // 6 chars: h e l l o \0
    char name[] = {'t', 'h', 'o', 'u', 'f', 'i', 'c', '\0'};
    printf("%s, %s\n", greeting, name);
    printf("first letter : %c\n", greeting[0]);
    greeting[0] = 'H';                              // strings in arrays can be changed
    printf("%s\n", greeting);
    printf("array size : %d\n", (int) sizeof(greeting));
    return 0;
}` },
      { title: 'Where the string stops', note: '`%s` prints characters until it reaches `\\0`. So `"hello\\0world!"` prints only `hello`, and a char array without a `\\0` prints garbage after the end.' },
    ]},
    { h: 'string.h functions', items: [
      'Include `<string.h>` for the standard string functions.',
      { sheet: 'string.h', table: { head: ['Function', 'Does', 'Example'], rows: [
        ['`strlen(s)`', 'Length, not counting `\\0`', '`strlen("hi")` is 2'],
        ['`strcpy(dest, src)`', 'Copies src into dest', '`strcpy(copy, name);`'],
        ['`strcat(dest, src)`', 'Adds src to the end of dest', '`strcat(full, " repo");`'],
        ['`strcmp(a, b)`', '0 if equal, below 0 if a comes first, above 0 if b comes first', '`strcmp("abc", "abd")` is negative'],
      ]}},
      { code: c`
#include <stdio.h>
#include <string.h>

int main() {
    char text[50] = "leave a star to ";
    char copy[50];
    strcpy(copy, text);
    strcat(text, "my github repo");
    printf("text : %s\n", text);
    printf("strlen : %d\n", (int) strlen(text));
    printf("sizeof : %d\n", (int) sizeof(text));
    printf("copy : %s\n", copy);
    printf("strcmp(copy, copy) : %d\n", strcmp(copy, copy));
    printf("strcmp(\"abc\", \"abd\") : %d\n", strcmp("abc", "abd"));
    return 0;
}` },
      { title: 'Common mix-up', note: '`sizeof` gives the size of the whole array (50 here). `strlen` counts the characters actually in use. Make sure `dest` is big enough before `strcpy` or `strcat`: C won\'t check.' },
    ]},
    { h: 'Reading a word', items: [
      '`scanf("%s", name)` reads one word, up to the first space. There is no `&` because the name of an array already is an address.',
      { code: c`
#include <stdio.h>
#include <string.h>

int main() {
    char name[30];
    scanf("%s", name);
    printf("hello %s, your name has %d letters", name, (int) strlen(name));
    return 0;
}`, input: 'thoufic' },
    ]},
  ],
  terms: [
    ['String', 'An array of char that ends with the null character `\\0`.'],
    ['Null character (\\0)', 'The character with code 0. It marks the end of a string.'],
    ['String literal', 'Text in double quotes, such as `"hello"`. C adds the `\\0` for you.'],
    ['%s', 'The format specifier for printing or reading a string.'],
    ['strlen', 'Returns the number of characters before the `\\0`.'],
    ['strcpy', 'Copies one string into another array.'],
    ['strcat', 'Joins one string onto the end of another (concatenation).'],
    ['strcmp', 'Compares two strings; gives 0 when they are equal.'],
  ],
  quiz: [
    { q: 'How many bytes does `char s[] = "cat";` take?', o: ['4', '3', '1', '8'], a: 0, why: 'Three letters plus the \\0.' },
    { q: 'What does this print?', code: c`
char s[] = "hello\0world";
printf("%s", s);`, o: ['hello', 'helloworld', 'hello world', 'world'], a: 0 },
    { q: 'What does `strcmp("apple", "apple")` return?', o: ['0', '1', '-1', '5'], a: 0 },
    { q: 'What is `strlen("hello")`?', o: ['5', '6', '4', '0'], a: 0 },
    { q: 'Why is there no & in `scanf("%s", name)`?', o: ['An array name is already an address', 'Strings never need input', 'It is a mistake', '%s adds it automatically'], a: 0 },
  ],
  tasks: [
    { t: 'Count the vowels (a, e, i, o, u) in the string and print `vowels : 10`.', start: c`
#include <stdio.h>

int main() {
    char s[] = "leave a star to my github repo";

    return 0;
}`, expect: 'vowels : 10', hint: 'Loop until s[i] == \'\\0\' and check each character with ||.', sol: c`
#include <stdio.h>

int main() {
    char s[] = "leave a star to my github repo";
    int count = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        char ch = s[i];
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') count++;
    }
    printf("vowels : %d", count);
    return 0;
}` },
    { t: 'Join the two words with `strcat` so it prints `Hello World`.', start: c`
#include <stdio.h>
#include <string.h>

int main() {
    char first[20] = "Hello ";
    char second[] = "World";

    return 0;
}`, expect: 'Hello World', sol: c`
#include <stdio.h>
#include <string.h>

int main() {
    char first[20] = "Hello ";
    char second[] = "World";
    strcat(first, second);
    printf("%s", first);
    return 0;
}` },
  ],
  fileNotes: {
    'strings.c': 'The `string3` line prints `string2` by mistake, so you see the tab version twice and never the new-line one.',
  },
},

/* ------------------------------------------------------------------ 11 */
{
  n: '11', slug: 'functions', title: 'Functions', group: 'Functions',
  short: 'Reusable blocks of code with parameters and return values.',
  lede: 'A function is a named block of code that takes input, does one job and gives back an output. Write it once, call it as often as you like. main() is itself a function.',
  sections: [
    { h: 'Writing and calling a function', items: [
      { code: c`
#include <stdio.h>

int add(int a, int b) {    // return type, name, parameters
    return a + b;
}

int main() {
    int sum = add(8, 10);  // call it with arguments
    printf("sum : %d\n", sum);
    printf("2 + 3 = %d\n", add(2, 3));
    return 0;
}` },
      { table: { head: ['Part', 'In the example', 'Means'], rows: [
        ['Return type', '`int`', 'The type of value the function hands back'],
        ['Name', '`add`', 'What you call it by'],
        ['Parameters', '`(int a, int b)`', 'The inputs, each with a type'],
        ['Body', '`{ return a + b; }`', 'The code that runs'],
        ['Arguments', '`add(8, 10)`', 'The actual values passed in a call'],
      ]}},
    ]},
    { h: 'void functions and prototypes', items: [
      'A function that hands nothing back has the return type `void`. If you want to write `main` first, put a **prototype** (just the first line, with a semicolon) above it.',
      { code: c`
#include <stdio.h>

void line(int width);      // prototype

int main() {
    line(10);
    printf("  Cstep\n");
    line(10);
    return 0;
}

void line(int width) {
    for (int i = 0; i < width; i++) printf("-");
    printf("\n");
}` },
      { sheet: 'Functions', table: { head: ['You write', 'It means'], rows: [
        ['`int square(int x) { return x * x; }`', 'Takes an int, gives back an int'],
        ['`void hello() { printf("hi"); }`', 'Takes nothing, gives back nothing'],
        ['`int square(int x);`', 'A prototype: declares it, body comes later'],
        ['`square(4)`', 'A call: runs it with x = 4'],
      ]}},
    ]},
    { h: 'Pass by value', items: [
      'C copies each argument into the parameter. Changing the parameter inside the function does not change the caller\'s variable.',
      { code: c`
#include <stdio.h>

void tryToChange(int x) {
    x = 100;
    printf("inside : %d\n", x);
}

int main() {
    int n = 5;
    tryToChange(n);
    printf("outside : %d\n", n);   // still 5
    return 0;
}` },
      { title: 'This is why scanf needs &', note: 'scanf can only change your variable because you give it the variable\'s address, not a copy of its value.' },
    ]},
  ],
  terms: [
    ['Function', 'A named, reusable block of code that can take inputs and return a value.'],
    ['Parameter', 'A variable in the function definition that receives an input: `int a`.'],
    ['Argument', 'The actual value passed in a call: the 8 in `add(8, 10)`.'],
    ['Return value', 'The value a function hands back with `return`.'],
    ['void', 'The return type of a function that returns nothing.'],
    ['Prototype', 'A declaration of a function, its first line with a semicolon, placed before it is used.'],
    ['Pass by value', 'C copies arguments into parameters, so the caller\'s variables aren\'t changed.'],
  ],
  quiz: [
    { q: 'What does this print?', code: c`
int twice(int x) { return x * 2; }
...
printf("%d", twice(twice(3)));`, o: ['12', '6', '9', '3'], a: 0 },
    { q: 'What is the return type of a function that returns nothing?', o: ['void', 'int', 'null', 'none'], a: 0 },
    { q: 'In `int add(int a, int b)`, what are a and b?', o: ['Parameters', 'Arguments', 'Return values', 'Prototypes'], a: 0 },
    { q: 'After `tryToChange(n)` sets its parameter to 100, what is n in main?', o: ['Unchanged', '100', '0', 'Garbage'], a: 0, why: 'The function only changed its own copy.' },
  ],
  tasks: [
    { t: 'Write a function `int square(int x)` and use it to print `square of 7 : 49`.', start: c`
#include <stdio.h>

// write square here

int main() {

    return 0;
}`, expect: 'square of 7 : 49', sol: c`
#include <stdio.h>

int square(int x) {
    return x * x;
}

int main() {
    printf("square of 7 : %d", square(7));
    return 0;
}` },
    { t: 'Write `int isEven(int n)` that returns 1 for even numbers and 0 for odd ones, then print the results for 4 and 7 as shown.', start: c`
#include <stdio.h>

int main() {

    return 0;
}`, expect: c`
isEven(4) : 1
isEven(7) : 0`, sol: c`
#include <stdio.h>

int isEven(int n) {
    return n % 2 == 0;
}

int main() {
    printf("isEven(4) : %d\n", isEven(4));
    printf("isEven(7) : %d", isEven(7));
    return 0;
}` },
  ],
  inputs: {
    'functions.c': '3\n4 5 6',
  },
  fileNotes: {
    'functions.c': 'Two bugs to fix. `scanf(" %d",num)` is missing the `&`, so scanf has nowhere to store the number: write `&num`. And the numbers are read but never added: put `sum += num;` in the loop and print `sum` after it.',
  },
},
];
