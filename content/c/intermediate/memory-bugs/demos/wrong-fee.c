#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *balances = malloc(4 * sizeof *balances);
    if (balances == NULL) {
        return 1;
    }
    balances[3] = 75;
    free(balances);

    int *fees = malloc(4 * sizeof *fees);
    if (fees == NULL) {
        return 1;
    }
    fees[3] = 2;
    printf("%d\n", balances[3]);
    free(fees);
    return 0;
}
