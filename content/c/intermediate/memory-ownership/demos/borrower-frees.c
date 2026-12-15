#include <stdio.h>
#include <stdlib.h>

int total(int *list, int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) {
        sum = sum + list[i];
    }
    free(list);
    return sum;
}

int main(void) {
    int *balances = malloc(2 * sizeof *balances);
    if (balances == NULL) {
        return 1;
    }
    balances[0] = 120;
    balances[1] = 40;
    printf("%d\n", total(balances, 2));
    free(balances);
    return 0;
}
