#include <stdio.h>
#include <stdlib.h>

// The caller owns the result and must free it. NULL means: no memory.
int *new_counters(int machines) {
    return calloc(machines, sizeof(int));
}

int main(void) {
    int *counts = new_counters(3);
    if (counts == NULL) {
        return 1;
    }
    counts[2] = 5;
    printf("%d %d %d\n", counts[0], counts[1], counts[2]);
    free(counts);
    counts = NULL;
    free(counts);
    return 0;
}
