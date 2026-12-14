#include <stdio.h>

void split(int amount, int *fifties, int *rest) {
    *fifties = amount / 50;
    *rest = amount % 50;
}

int main(void) {
    int notes = 0;
    int left_over = 0;

    split(180, &notes, &left_over);
    printf("%d notes, %d left over\n", notes, left_over);
    return 0;
}
