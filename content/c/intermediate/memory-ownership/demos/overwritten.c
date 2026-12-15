#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *fees = malloc(4 * sizeof *fees);
    if (fees == NULL) {
        return 1;
    }
    fees = malloc(8 * sizeof *fees);
    if (fees == NULL) {
        return 1;
    }
    fees[0] = 2;
    printf("%d\n", fees[0]);
    free(fees);
    return 0;
}
