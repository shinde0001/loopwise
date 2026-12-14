#include <stdio.h>

int main(void) {
    int balance = 30;

    if (balance < 50) {
        printf("Not enough money\n");
        break;
    }

    printf("Here are your 50\n");
    return 0;
}
