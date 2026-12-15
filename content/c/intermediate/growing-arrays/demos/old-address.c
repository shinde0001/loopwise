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
    amounts[1] = 45;
    printf("%d\n", amounts[1]);
    free(grown);
    return 0;
}
