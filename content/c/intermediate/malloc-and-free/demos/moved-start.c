#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *balances = malloc(3 * sizeof *balances);
    if (balances == NULL) {
        return 1;
    }
    balances[0] = 120;
    balances = balances + 1;
    free(balances);
    printf("Freed\n");
    return 0;
}
