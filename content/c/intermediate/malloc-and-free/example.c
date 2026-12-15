#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 0;
    scanf("%d", &n);
    int *balances = malloc(n * sizeof *balances);
    if (balances == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &balances[i]);
    }
    printf("%d customers, the last one has %d\n", n, balances[n - 1]);
    free(balances);
    return 0;
}
