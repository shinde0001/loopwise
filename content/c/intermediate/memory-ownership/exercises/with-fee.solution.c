#include <stdio.h>
#include <stdlib.h>

// Returns a NEW block with every balance minus fee. balances stays unchanged.
// The caller owns the result and must free it. NULL means: no memory.
int *with_fee(const int *balances, int n, int fee) {
    int *result = malloc(n * sizeof *result);
    if (result == NULL) {
        return NULL;
    }
    for (int i = 0; i < n; i++) {
        result[i] = balances[i] - fee;
    }
    return result;
}

int main(void) {
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 1 || n > 100) {
        return 1;
    }
    int today[100];
    for (int i = 0; i < n; i++) {
        scanf("%d", &today[i]);
    }

    int *plan = with_fee(today, n, 2);
    if (plan == NULL) {
        printf("Not enough memory\n");
        return 1;
    }
    for (int i = 0; i < n; i++) {
        printf("%d -> %d\n", today[i], plan[i]);
    }
    free(plan);
    return 0;
}
