#include <stdio.h>
#include <stdlib.h>

// Adds value at the end of the list. Grows the block first if it is full:
// room for 4 at the start, then twice the room each time.
// Returns 1 if it worked, 0 if there was no memory. Then the list is unchanged.
int push(int **list, int *size, int *capacity, int value) {
    if (*size == *capacity) {
        int bigger = *capacity == 0 ? 4 : *capacity * 2;
        int *grown = realloc(*list, bigger * sizeof *grown);
        if (grown == NULL) {
            return 0;
        }
        *list = grown;
        *capacity = bigger;
    }
    (*list)[*size] = value;
    *size = *size + 1;
    return 1;
}

int main(void) {
    int *list = NULL;
    int size = 0;
    int capacity = 0;
    int value = 0;
    while (scanf("%d", &value) == 1) {
        if (!push(&list, &size, &capacity, value)) {
            printf("Not enough memory\n");
            break;
        }
    }
    int total = 0;
    for (int i = 0; i < size; i++) {
        total = total + list[i];
    }
    printf("Count: %d\nRoom: %d\nTotal: %d\n", size, capacity, total);
    free(list);
    return 0;
}
