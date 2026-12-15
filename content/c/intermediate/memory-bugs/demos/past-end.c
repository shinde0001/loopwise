#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 3;
    int *balances = malloc(n * sizeof *balances);
    if (balances == NULL) {
        return 1;
    }
    for (int i = 0; i <= n; i++) {
        balances[i] = 100;
    }
    printf("%d\n", balances[0]);
    free(balances);
    return 0;
}
