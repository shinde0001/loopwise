#include <stdio.h>

// Write digit_sum here.

int main(void) {
    int number = 0;
    scanf("%d", &number);

    int sum = 0;
    while (number > 0) {
        sum = sum + number % 10;
        number = number / 10;
    }
    printf("Number %d, digit sum %d\n", number, sum);
    return 0;
}
