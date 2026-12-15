#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 1) {
        printf("No customers\n");
        return 1;
    }
    int *balances = malloc(n * sizeof *balances);
    if (balances == NULL) {
        printf("Not enough memory\n");
        return 1;
    }

    int total = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &balances[i]);
        total = total + balances[i];
    }
    printf("Total: %d\n", total);
    printf("Last: %d\n", balances[n - 1]);
    free(balances);
    return 0;
}
