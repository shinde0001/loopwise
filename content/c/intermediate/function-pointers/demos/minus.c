#include <stdio.h>
#include <stdlib.h>

int by_size(const void *a, const void *b) {
    const int *x = a;
    const int *y = b;
    return *x - *y;
}

int main(void) {
    int amounts[3] = {2000000000, -1500000000, 7};

    qsort(amounts, 3, sizeof amounts[0], by_size);
    printf("%d %d %d\n", amounts[0], amounts[1], amounts[2]);
    return 0;
}
