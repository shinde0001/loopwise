#include <stdio.h>
#include <stdlib.h>

int smaller_first(const void *a, const void *b) {
    const int *x = a;
    const int *y = b;
    return (*x > *y) - (*x < *y);
}

int main(void) {
    int amounts[6] = {120, 45, 300, 7, 88, 45};

    qsort(amounts, 6, sizeof amounts[0], smaller_first);
    for (int i = 0; i < 6; i++) {
        printf("%d ", amounts[i]);
    }
    printf("\n");
    return 0;
}
