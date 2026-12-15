#include <stdio.h>

#define MAX(a, b) ((a) > (b) ? (a) : (b))

int ask(void) {
    printf("Asked the card reader\n");
    return 50;
}

int main(void) {
    int amount = MAX(ask(), 20);
    printf("Amount: %d\n", amount);
    return 0;
}
