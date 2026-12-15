#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 4;
    int *fees = calloc(n, sizeof *fees);
    if (fees == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        fees[i] = fees[i] + 2 * i;
    }
    printf("%d %d\n", fees[0], fees[n - 1]);
    free(fees);
    fees = NULL;
    return 0;
}
