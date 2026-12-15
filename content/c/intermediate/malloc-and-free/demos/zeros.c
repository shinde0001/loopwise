#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int machines = 4;
    int *counts = calloc(machines, sizeof *counts);
    if (counts == NULL) {
        return 1;
    }
    counts[2] = counts[2] + 1;
    for (int i = 0; i < machines; i++) {
        printf("%d ", counts[i]);
    }
    printf("\n");
    free(counts);
    return 0;
}
