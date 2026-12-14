#include <stdio.h>

int main(void) {
    const int right_pin = 4711;
    int pin = 0;
    int tries = 0;

    do {
        printf("Please type your PIN:\n");
        scanf("%d", &pin);
        tries = tries + 1;
    } while (pin != right_pin && tries < 3);

    if (pin == right_pin) {
        printf("Welcome\n");
    } else {
        printf("Your card stays here\n");
    }
    return 0;
}
