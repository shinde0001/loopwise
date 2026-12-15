#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int capacity = 4;
    int size = 0;
    int *amounts = malloc(capacity * sizeof *amounts);
    if (amounts == NULL) {
        return 1;
    }

    int value = 0;
    while (scanf("%d", &value) == 1) {
        // The block has room for 4. Make it grow before it is full.
        amounts[size] = value;
        size++;
    }

    printf("%d amounts:", size);
    for (int i = size - 1; i >= 0; i--) {
        printf(" %d", amounts[i]);
    }
    printf("\n");
    free(amounts);
    return 0;
}
