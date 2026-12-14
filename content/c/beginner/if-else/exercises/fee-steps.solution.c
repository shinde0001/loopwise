#include <stdio.h>

int main(void) {
    int amount = 0;
    int values = scanf("%d", &amount);

    if (values != 1) {
        printf("Please type a number\n");
    } else if (amount >= 500) {
        printf("Fee: 0\n");
    } else if (amount >= 100) {
        printf("Fee: 1\n");
    } else {
        printf("Fee: 2\n");
    }
    return 0;
}
