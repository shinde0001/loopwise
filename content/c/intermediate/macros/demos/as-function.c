#include <stdio.h>

int larger(int a, int b) {
    return a > b ? a : b;
}

int ask(void) {
    printf("Asked the card reader\n");
    return 50;
}

int main(void) {
    int amount = larger(ask(), 20);
    printf("Amount: %d\n", amount);
    return 0;
}
