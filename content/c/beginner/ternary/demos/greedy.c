#include <stdio.h>

int main(void) {
    int amount = 50;

    printf("To pay: %d\n", amount + amount >= 100 ? 0 : 2);
    return 0;
}
