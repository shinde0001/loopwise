#include <stdio.h>

int digit_sum(int number) {
    int sum = 0;
    while (number > 0) {
        sum = sum + number % 10;
        number = number / 10;
    }
    return sum;
}

int main(void) {
    int number = 0;
    scanf("%d", &number);
    printf("Number %d, digit sum %d\n", number, digit_sum(number));
    return 0;
}
