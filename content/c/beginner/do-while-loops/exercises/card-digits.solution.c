#include <stdio.h>

int main(void) {
    int number = 0;
    scanf("%d", &number);

    int digits = 0;
    int sum = 0;
    do {
        sum = sum + number % 10;
        number = number / 10;
        digits = digits + 1;
    } while (number > 0);

    printf("Digits: %d\n", digits);
    printf("Sum: %d\n", sum);
    return 0;
}
