#include <stdio.h>

void swap(int *a, int *b) {
    int spare = *a;
    *a = *b;
    *b = spare;
}

int main(void) {
    int left = 10;
    int right = 99;

    swap(&left, &right);
    printf("left %d, right %d\n", left, right);
    return 0;
}
