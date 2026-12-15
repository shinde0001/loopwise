#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *notes = calloc(n, sizeof *notes);
    if (notes == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        notes[i] = 10 * (i + 1);
    }
    int total = 0;
    for (int i = 0; i < n; i++) {
        total = total + notes[i];
    }
    printf("%d\n", total);
    free(notes);
    notes = NULL;
    return 0;
}
