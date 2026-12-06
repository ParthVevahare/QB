-- Additive, repeat-safe import for the December 2025 SPM ESE (Sets P, R, S).
-- Question text is stored in public.questions; C solutions and supplied cases are
-- keyed by source_tag in lib/answers.ts and lib/examples.ts in the QB app.
BEGIN;

ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS module integer,
  ADD COLUMN IF NOT EXISTS topic text,
  ADD COLUMN IF NOT EXISTS source_tag text,
  ADD COLUMN IF NOT EXISTS ese_marks text,
  ADD COLUMN IF NOT EXISTS year integer;

CREATE UNIQUE INDEX IF NOT EXISTS questions_source_tag_uidx
  ON public.questions (source_tag)
  WHERE source_tag IS NOT NULL;

WITH requested_questions (title, platform, difficulty, topics, module, topic, source_tag, ese_marks, year) AS (
  VALUES
  ('The given program contains compiler errors, logical errors, syntax issues, or missing statements (spanning multiple lines). 1. Identify and explain the errors. 2. Provide the corrected code in the format: Line no | Error | Explanation | Corrected code.

01 #include <stdio.h>
02 int main() {
03     int numbers[5];
04     int i, sum;
05     float avg;
06     int largest = 0;
07     printf("Enter 5 numbers: ");
08     for(i = 0; i <= 5; i++) {
09         scanf("%d", &numbers[i]);
10     }
11     for(i = 0; i < 5; i++) {
12         sum = sum + numbers[i];
13     }
14     avg = sum / 5;
15     printf("Sum = %d\n", sum);
16     printf("Average = %f\n", avg);
17     for(i = 0; i < 5; i++) ;{
18         if(numbers[i] > largest) {
19             largest = numbers[i];
20         }
21     }
22     printf("Largest number = %d\n", largest);
23     return 1;
24 }', 'Custom', 'Medium', ARRAY['Arrays: 1-D, Multidimensional, Declaration, Initialization, Reading and Displaying']::text[], 3, 'Arrays: 1-D, Multidimensional, Declaration, Initialization, Reading and Displaying', 'ESE-P-2025-Q1', '10', 2025),
  ('Write a C program to store and display information of N employees using nested structures. Each employee has: Employee ID, Name, Salary, and Address (which contains House number, City, Pin code). Use an array of structures to store data for multiple employees. Display all employee details in the correct format. Also write an algorithm or draw a flowchart.', 'Custom', 'Medium', ARRAY['Structures and Unions']::text[], 4, 'Structures and Unions', 'ESE-P-2025-Q2', '20', 2025),
  ('Write a C program to perform the following operations on two matrices: 1. Read two matrices A and B from the user. 2. Check whether the matrices can be added and multiplied. 3. Implement the following using separate functions and pointer-based 2D array access: Matrix Addition, Matrix Multiplication, Displaying a matrix. 4. Display appropriate error messages if addition or multiplication is not possible. Also write an algorithm or draw a flowchart.', 'Custom', 'Medium', ARRAY['Introduction to Pointers', 'Arrays: 1-D, Multidimensional, Declaration, Initialization, Reading and Displaying']::text[], 4, 'Introduction to Pointers', 'ESE-P-2025-Q3', '20', 2025),
  ('Write a C program using pointers and functions to: 1. Read N integers from the user and store them in an array. 2. Pass the base address of the array and its size to a function named process(). 3. The function must, using pointers only, find the minimum element and compute the sum. 4. Return these results to the main function. 5. Display the results in a clear format. You must use pointer arithmetic (e.g., *(ptr + i)) inside the function. Also write an algorithm or draw a flowchart.', 'Custom', 'Medium', ARRAY['Introduction to Pointers', 'User Defined Functions']::text[], 4, 'Introduction to Pointers', 'ESE-P-2025-Q4-i', '10', 2025),
  ('Write a C program that: 1. Reads two integer numbers from the user. 2. Uses a function to swap the values of the two numbers. 3. The function must use pointers to swap the numbers (call by reference). 4. Displays the numbers before and after swapping. Also write an algorithm or draw a flowchart.', 'Custom', 'Medium', ARRAY['Introduction to Pointers', 'User Defined Functions']::text[], 4, 'Introduction to Pointers', 'ESE-P-2025-Q4-ii', '10', 2025),
  ('Debug the program. Write a C program where the user selects a day of the week by entering a number from 1-7. Keep repeating the selection until the user wants to stop. Draw the solution table (Line no | Error | Explanation | Corrected code) in the answer sheet.

 1. #include <stdio.h>
 2. int main() {
 3.     int choice, cont;
 4.     do {
 5.         printf("\nSelect a day of the week:\n");
 6.         printf("1. Monday\n");
 7.         printf("2. Tuesday\n");
 8.         printf("3. Wednesday\n");
 9.         printf("4. Thursday\n");
10.         printf("5. Friday\n");
11.         printf("6. Saturday\n");
12.         printf("7. Sunday\n");
13.         printf("Enter your choice (1-7): ");
14.         scanf("%d", choice);
15.         switch(choice) {
16.             case 1: printf("You selected: Monday\n"); break;
17.             case 2: printf("You selected: Tuesday\n"); break;
18.             case 3: printf("You selected: Wednesday\n"); break;
19.             case 4: printf("You selected: Thursday\n"); break;
20.             case 5: printf("You selected: Friday\n");
21.             case 6: printf("You selected: Saturday\n"); break;
22.             case 7: printf("You selected: Sunday\n"); break;
23.             ____: printf("Invalid choice! Please enter between 1-7.\n");
24.         }
25.         printf("Do you want to continue? (1 = Yes, 0 = No): ");
26.         scanf("%d", &cont);
27.     } while(cont = 100);
28.     printf("Program ended.\n");
29.     return 0;
30. }', 'Custom', 'Medium', ARRAY['Decision Making and Branching Control Structures', 'Looping Control Structures, Flag Concept, Counting Loops']::text[], 2, 'Decision Making and Branching Control Structures', 'ESE-R-2025-Q1', '10', 2025),
  ('Write a program using a structure Product to store product ID, product name, and price for 5 products. Display all product details on the screen. Create a function to calculate the total inventory value and find the costliest product. Also write the algorithm OR draw the flowchart.', 'Custom', 'Medium', ARRAY['Structures and Unions', 'User Defined Functions']::text[], 4, 'Structures and Unions', 'ESE-R-2025-Q2-i', '20', 2025),
  ('Write a program to store monthly expenses under 4 categories (Food, Transport, Bills, Others) for 3 months using a two-dimensional array. (i) Write functions to read and display the values in a table. (ii) Calculate the total expense in each category. (iii) Calculate the total expense in each month. Also write the algorithm OR draw the flowchart.', 'Custom', 'Medium', ARRAY['Arrays: 1-D, Multidimensional, Declaration, Initialization, Reading and Displaying', 'User Defined Functions']::text[], 3, 'Arrays: 1-D, Multidimensional, Declaration, Initialization, Reading and Displaying', 'ESE-R-2025-Q3', '20', 2025),
  ('Write a program that reads two values x and y and uses a recursive function to compute x^y. Also write the algorithm OR draw the flowchart.', 'Custom', 'Medium', ARRAY['User Defined Functions']::text[], 4, 'User Defined Functions', 'ESE-R-2025-Q4-i', '10', 2025),
  ('Copy Array Elements Using Pointers. Write a program that: (i) Accepts n from the user. (ii) Reads n integers into an array A. (iii) Uses pointers to copy all elements from array A to array B (no indexing allowed). (iv) Displays array B. Also write the algorithm OR draw the flowchart.', 'Custom', 'Medium', ARRAY['Introduction to Pointers', 'Arrays: 1-D, Multidimensional, Declaration, Initialization, Reading and Displaying']::text[], 4, 'Introduction to Pointers', 'ESE-R-2025-Q4-ii', '10', 2025),
  ('The given program contains compiler errors, logical errors, syntax issues, or missing statements (spanning multiple lines). 1. Identify and explain the errors. 2. Provide the corrected code in the format: Line no | Error | Explanation | Corrected code. (Fill the blanks at lines 23 and 26 as well.)

 1. #include <stdio.h>
 2.
 3. #define MAX_SIZE=100;
 4.
 5. void main()
 6. {
 7. char str[MAX_SIZE],search[MAX_SIZE];
 8. int count;
 9. printf("Enter any string: ");
10. gets(str);
11. printf("Enter word to search occurrences: ");
12. gets(search);
13. count = countoccurences(str, search);
14. printf("Total occurrences of %c: %d", search, count);
15. }
16. int countoccurences(int *str, int *search)
17. {
18. int i, j, found, count;
19. int stringlength, searchlength;
20. stringlength = strlen(str);
21. searchlength = strlen(search);
22. count = 0;
23. for(i=0; i <= ______; i++)
24. {
25. found = 1;
26. for(j=0; j< ______ ; j++)
27. { if(str[i + j] != search[j])
28. { found = 0;
29. break; }}
30. if(found == 1)
31. count++; }
32. return count;}', 'Custom', 'Medium', ARRAY['Character Arrays and Strings', 'User Defined Functions']::text[], 3, 'Character Arrays and Strings', 'ESE-S-2025-Q1', '10', 2025),
  ('Create an array of structures to specify data of customers in a bank. The data to be stored is: Account number, Name, Balance in account. Assume a maximum of 50 customers in the bank. Also draw a flowchart or write an algorithm. (a) Write a function to print the Account number and name of each customer with balance below Rs. 100. (b) If a customer requests a withdrawal or deposit, it is given in the form: Acct. no, amount, code (1 for deposit, 0 for withdrawal); otherwise display the message: "The balance is insufficient for the specified withdrawal".', 'Custom', 'Medium', ARRAY['Structures and Unions', 'User Defined Functions']::text[], 4, 'Structures and Unions', 'ESE-S-2025-Q2', '20', 2025),
  ('Write a program to obtain the transpose of a 3 x 3 matrix and also perform the sum of diagonal elements. Make a function named Transpose. Also draw a flowchart or write an algorithm. Note: The transpose of a matrix is obtained by exchanging the elements of each row with the elements of the corresponding column.', 'Custom', 'Medium', ARRAY['Arrays: 1-D, Multidimensional, Declaration, Initialization, Reading and Displaying', 'User Defined Functions']::text[], 3, 'Arrays: 1-D, Multidimensional, Declaration, Initialization, Reading and Displaying', 'ESE-S-2025-Q3', '20', 2025),
  ('A N-digit positive integer is entered through the keyboard. Write a C program and build a function to calculate the product of digits of the N-digit number using recursion. Also draw a flowchart or write an algorithm.', 'Custom', 'Medium', ARRAY['User Defined Functions']::text[], 4, 'User Defined Functions', 'ESE-S-2025-Q4-i', '10', 2025),
  ('Write a program to reverse the string stored in the following string: char *s[ ] = "To err is human". Also draw a flowchart or write an algorithm.', 'Custom', 'Medium', ARRAY['Character Arrays and Strings']::text[], 3, 'Character Arrays and Strings', 'ESE-S-2025-Q4-ii', '10', 2025)
)
INSERT INTO public.questions (title, platform, difficulty, topics, module, topic, source_tag, ese_marks, year)
SELECT r.title, r.platform, r.difficulty, r.topics, r.module, r.topic, r.source_tag, r.ese_marks, r.year
FROM requested_questions AS r
WHERE NOT EXISTS (SELECT 1 FROM public.questions AS q WHERE q.source_tag = r.source_tag)
ON CONFLICT (source_tag) WHERE source_tag IS NOT NULL DO NOTHING;

COMMIT;
