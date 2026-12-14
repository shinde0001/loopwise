#include <stdio.h>

void swap(int *a, int *b) {
    int spare = *a;
    *a = *b;
    *b = spare;
}

int main(void) {
    int small = 0;
    int large = 0;

    scanf("%d %d", &small, &large);
    if (small > large) {
        swap(&small, &large);
    }
    printf("%d %d\n", small, large);
    return 0;
}
