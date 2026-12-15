#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 3;
    int *balances = malloc(n * sizeof *balances);
    if (balances == NULL) {
        return 1;
    }
    balances[0] = 120;
    balances[1] = 40;
    balances[2] = 300;
    printf("%d %d %d\n", balances[0], balances[1], balances[2]);
    free(balances);
    return 0;
}
