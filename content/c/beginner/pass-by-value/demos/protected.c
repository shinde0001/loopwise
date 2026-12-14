#include <stdio.h>

int count_digits(int number) {
    int digits = 1;
    while (number >= 10) {
        number = number / 10;
        digits = digits + 1;
    }
    return digits;
}

int main(void) {
    int account = 471100;

    printf("%d digits\n", count_digits(account));
    printf("Account %d\n", account);
    return 0;
}
