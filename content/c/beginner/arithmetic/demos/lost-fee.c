#include <stdio.h>

int main(void) {
    int cents = 28000;
    int part = 2 / 100;
    int fee = cents * part;

    printf("Fee: %d cents\n", fee);
    return 0;
}
