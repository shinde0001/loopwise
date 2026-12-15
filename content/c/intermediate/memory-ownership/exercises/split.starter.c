#include <stdio.h>
#include <stdlib.h>

// Makes two NEW blocks: the values below limit, and the values from limit up,
// each in their original order. Stores their addresses and lengths at the pointers.
// The caller owns both blocks. Returns 1 on success. On failure, it returns 0,
// frees whatever it already got, and stores nothing.
int split(const int *values, int n, int limit, int **small, int *n_small, int **large, int *n_large) {
    return 0;
}

int main(void) {
    int values[100];
    int n = 0;
    int limit = 0;
    scanf("%d", &limit);
    while (n < 100 && scanf("%d", &values[n]) == 1) {
        n++;
    }
    int *small = NULL;
    int *large = NULL;
    int n_small = 0;
    int n_large = 0;
    if (!split(values, n, limit, &small, &n_small, &large, &n_large)) {
        printf("Not enough memory\n");
        return 1;
    }
    printf("Below %d:", limit);
    for (int i = 0; i < n_small; i++) {
        printf(" %d", small[i]);
    }
    printf("\nFrom %d:", limit);
    for (int i = 0; i < n_large; i++) {
        printf(" %d", large[i]);
    }
    printf("\n");
    free(small);
    free(large);
    return 0;
}
