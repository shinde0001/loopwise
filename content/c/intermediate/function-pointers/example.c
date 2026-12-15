#include <stdio.h>
#include <stdlib.h>

int smaller_first(const void *a, const void *b) {
    const int *x = a;
    const int *y = b;
    return (*x > *y) - (*x < *y);
}

int larger_first(const void *a, const void *b) {
    return smaller_first(b, a);
}

int main(void) {
    int amounts[5] = {120, 45, 300, 7, 88};

    qsort(amounts, 5, sizeof amounts[0], larger_first);
    printf("%d %d %d %d %d\n", amounts[0], amounts[1], amounts[2], amounts[3], amounts[4]);
    return 0;
}
