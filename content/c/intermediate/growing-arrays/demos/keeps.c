#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *amounts = malloc(2 * sizeof *amounts);
    if (amounts == NULL) {
        return 1;
    }
    amounts[0] = 120;
    amounts[1] = 40;

    int *grown = realloc(amounts, 4 * sizeof *grown);
    if (grown == NULL) {
        free(amounts);
        return 1;
    }
    amounts = grown;
    amounts[2] = 300;
    amounts[3] = 75;
    printf("%d %d %d %d\n", amounts[0], amounts[1], amounts[2], amounts[3]);
    free(amounts);
    return 0;
}
