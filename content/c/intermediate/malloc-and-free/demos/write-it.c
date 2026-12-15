#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *fees = malloc(n * sizeof *fees);
    if (fees == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        fees[i] = 2 * (i + 1);
    }
    printf("First %d, last %d\n", fees[0], fees[n - 1]);
    free(fees);
    return 0;
}
