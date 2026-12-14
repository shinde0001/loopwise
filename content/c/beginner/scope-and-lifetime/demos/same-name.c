#include <stdio.h>

void count_notes(void) {
    int total = 3;
    total = total + 1;
    printf("Notes: %d\n", total);
}

int main(void) {
    int total = 240;

    count_notes();
    printf("Balance: %d\n", total);
    return 0;
}
