#include <stdio.h>

int main(void) {
    int notes = 7;
    int customers = 2;

    printf("%.2f\n", (double)notes / customers);
    printf("%.2f\n", (double)(notes / customers));
    return 0;
}
