#include <stdio.h>

int main(void) {
    int amount = 0;

    if (scanf("%d", &amount) == 1) {
        printf("You want %d\n", amount);
    } else {
        printf("Please type a whole number.\n");
    }
    return 0;
}
