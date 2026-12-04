export const ANSWERS: Record<string, string> = {
  "M2E-1": `#include <stdio.h>
int main() {
    int n;
    scanf("%d", &n);
    if (n % 5 == 0) printf("Divisible by 5");
    else printf("Not divisible by 5");
    return 0;
}`,
  "M2E-2": `#include <stdio.h>
int main() {
    char ch;
    scanf("%c", &ch);
    if (ch >= 'A' && ch <= 'Z') printf("Uppercase");
    else printf("Not uppercase");
    return 0;
}`,
  "M2E-3": `#include <stdio.h>
int main() {
    float price;
    scanf("%f", &price);
    if (price > 500) price = price - price * 0.10;
    printf("Final price = %.2f", price);
    return 0;
}`,
  "M2E-4": `#include <stdio.h>
int main() {
    int age;
    scanf("%d", &age);
    if (age >= 60) printf("Eligible for discount");
    else printf("Not eligible");
    return 0;
}`,
  "M2E-5": `#include <stdio.h>
int main() {
    int a, b;
    scanf("%d%d", &a, &b);
    if (a < b) printf("Smaller = %d", a);
    else printf("Smaller = %d", b);
    return 0;
}`,
  "M2E-6": `#include <stdio.h>
int main() {
    int n;
    scanf("%d", &n);
    if (n % 3 == 0) printf("Multiple of 3");
    else printf("Not a multiple of 3");
    return 0;
}`,
  "M2E-7": `#include <stdio.h>
int main() {
    int marks;
    scanf("%d", &marks);
    if (marks >= 35) printf("Pass");
    else printf("Fail");
    return 0;
}`,
  "M2E-8": `#include <stdio.h>
int main() {
    int n;
    scanf("%d", &n);
    if (n > 100) printf("Greater than 100");
    else if (n < 100) printf("Less than 100");
    else printf("Equal to 100");
    return 0;
}`,
  "M2E-9": `#include <stdio.h>
int main() {
    int i;
    for (i = 2; i <= 20; i += 2) printf("%d ", i);
    return 0;
}`,
  "M2E-10": `#include <stdio.h>
int main() {
    int i = 10;
    while (i >= 1) { printf("%d ", i); i--; }
    return 0;
}`,
  "M2E-11": `#include <stdio.h>
int main() {
    int i, sum = 0;
    for (i = 2; i <= 20; i += 2) sum += i;
    printf("Sum = %d", sum);
    return 0;
}`,
  "M2E-12": `#include <stdio.h>
int main() {
    int i;
    for (i = 1; i <= 5; i++) printf("%d ", i * i);
    return 0;
}`,
  "M2E-13": `#include <stdio.h>
int main() {
    int i = 1;
    do { printf("Welcome\\n"); i++; } while (i <= 3);
    return 0;
}`,
  "M2E-14": `#include <stdio.h>
int main() {
    int i, count = 0;
    for (i = 1; i <= 50; i++)
        if (i % 6 == 0) count++;
    printf("Count = %d", count);
    return 0;
}`,
  "M2E-15": `#include <stdio.h>
int main() {
    int i, marks, total = 0;
    for (i = 1; i <= 5; i++) {
        scanf("%d", &marks);
        total += marks;
    }
    printf("Total = %d", total);
    return 0;
}`,
  "M3E-1": `#include <stdio.h>
int main() {
    int a[5], i;
    for (i = 0; i < 5; i++) scanf("%d", &a[i]);
    for (i = 4; i >= 0; i--) printf("%d ", a[i]);
    return 0;
}`,
  "M3E-2": `#include <stdio.h>
int main() {
    int a[100], n, x, i, count = 0;
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &x);
    for (i = 0; i < n; i++) if (a[i] == x) count++;
    printf("Frequency = %d", count);
    return 0;
}`,
  "M3E-3": `#include <stdio.h>
int main() {
    int a[5], i, sum = 0;
    for (i = 0; i < 5; i++) { scanf("%d", &a[i]); sum += a[i]; }
    printf("Sum = %d", sum);
    return 0;
}`,
  "M3E-4": `#include <stdio.h>
int main() {
    int a[5], b[5], i;
    for (i = 0; i < 5; i++) scanf("%d", &a[i]);
    for (i = 0; i < 5; i++) b[i] = a[i];
    for (i = 0; i < 5; i++) printf("%d ", b[i]);
    return 0;
}`,
  "M3E-5": `#include <stdio.h>
int main() {
    int a[5], i;
    for (i = 0; i < 5; i++) scanf("%d", &a[i]);
    printf("First = %d\\nLast = %d", a[0], a[4]);
    return 0;
}`,
  "M3E-6": `#include <stdio.h>
int main() {
    int a[100], n, i, sorted = 1;
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%d", &a[i]);
    for (i = 1; i < n; i++) if (a[i] < a[i-1]) sorted = 0;
    if (sorted) printf("Sorted");
    else printf("Not sorted");
    return 0;
}`,
  "M3E-7": `#include <stdio.h>
int main() {
    int a[5], i, sum = 0;
    for (i = 0; i < 5; i++) { scanf("%d", &a[i]); sum += a[i]; }
    printf("Average = %.2f", sum / 5.0);
    return 0;
}`,
  "M3E-8": `#include <stdio.h>
int main() {
    int a[2][2], i, j;
    for (i = 0; i < 2; i++)
        for (j = 0; j < 2; j++) scanf("%d", &a[i][j]);
    for (i = 0; i < 2; i++) {
        for (j = 0; j < 2; j++) printf("%d ", a[i][j]);
        printf("\\n");
    }
    return 0;
}`,
  "M4E-1": `#include <stdio.h>
int square(int n) { return n * n; }
int main() {
    int n;
    scanf("%d", &n);
    printf("Square = %d", square(n));
    return 0;
}`,
  "M4E-2": `#include <stdio.h>
int isEven(int n) { return n % 2 == 0; }
int main() {
    int n;
    scanf("%d", &n);
    if (isEven(n)) printf("Even");
    else printf("Odd");
    return 0;
}`,
  "M4E-3": `#include <stdio.h>
void greet() { printf("Hello, welcome!"); }
int main() {
    greet();
    return 0;
}`,
  "M4E-4": `#include <stdio.h>
int multiply(int a, int b) { return a * b; }
int main() {
    int a, b;
    scanf("%d%d", &a, &b);
    printf("Product = %d", multiply(a, b));
    return 0;
}`,
  "M4E-5": `#include <stdio.h>
int maxOfThree(int a, int b, int c) {
    int max = a;
    if (b > max) max = b;
    if (c > max) max = c;
    return max;
}
int main() {
    int a, b, c;
    scanf("%d%d%d", &a, &b, &c);
    printf("Largest = %d", maxOfThree(a, b, c));
    return 0;
}`,
  "M4E-6": `#include <stdio.h>
void printTable(int n) {
    int i;
    for (i = 1; i <= 10; i++) printf("%d x %d = %d\\n", n, i, n*i);
}
int main() {
    int n;
    scanf("%d", &n);
    printTable(n);
    return 0;
}`,
  "M4E-7": `#include <stdio.h>
float celsiusToFahrenheit(float c) { return (c * 9 / 5) + 32; }
int main() {
    float c;
    scanf("%f", &c);
    printf("Fahrenheit = %.2f", celsiusToFahrenheit(c));
    return 0;
}`,
  "M4E-8": `#include <stdio.h>
int isVowel(char ch) {
    if (ch=='a'||ch=='e'||ch=='i'||ch=='o'||ch=='u'||
        ch=='A'||ch=='E'||ch=='I'||ch=='O'||ch=='U') return 1;
    return 0;
}
int main() {
    char ch;
    scanf(" %c", &ch);
    if (isVowel(ch)) printf("Vowel");
    else printf("Not a vowel");
    return 0;
}`,
};
