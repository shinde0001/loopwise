#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *items = NULL;
    int capacity = 0;
    for (int size = 0; size < 5; size++) {
        if (size == capacity) {
            capacity = capacity == 0 ? 1 : capacity * 2;
            int *grown = realloc(items, capacity * sizeof *grown);
            if (grown == NULL) {
                free(items);
                return 1;
            }
            items = grown;
            printf("size %d: room for %d\n", size, capacity);
        }
        items[size] = 10 * size;
    }
    printf("last: %d\n", items[4]);
    free(items);
    return 0;
}
