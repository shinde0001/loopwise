#include <stdio.h>
#include <stdlib.h>

// The caller owns the result and must free it. NULL means: no memory.
int *repeat(int value, int n) {
    int *list = malloc(n * sizeof *list);
    if (list == NULL) {
        return NULL;
    }
    for (int i = 0; i < n; i++) {
        list[i] = value;
    }
    return list;
}

int main(void) {
    int *fees = repeat(2, 4);
    if (fees == NULL) {
        return 1;
    }
    printf("%d %d\n", fees[0], fees[3]);
    free(fees);
    fees = NULL;
    return 0;
}
