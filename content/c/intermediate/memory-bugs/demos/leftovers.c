#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *counts = malloc(3 * sizeof *counts);
    if (counts == NULL) {
        return 1;
    }
    counts[1] = counts[1] + 1;
    printf("%d\n", counts[1]);
    free(counts);
    return 0;
}
