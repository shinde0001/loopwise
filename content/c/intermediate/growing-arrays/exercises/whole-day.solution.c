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
        if (size == capacity) {
            int *grown = realloc(amounts, 2 * capacity * sizeof *grown);
            if (grown == NULL) {
                free(amounts);
                return 1;
            }
            amounts = grown;
            capacity = 2 * capacity;
        }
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
