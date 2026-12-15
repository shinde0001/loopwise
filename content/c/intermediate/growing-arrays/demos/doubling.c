#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *items = NULL;
    int capacity = 0;
    int calls = 0;
    long copies = 0;
    for (int size = 0; size < 1000; size++) {
        if (size == capacity) {
            capacity = capacity == 0 ? 1 : capacity * 2;
            int *grown = realloc(items, capacity * sizeof *grown);
            if (grown == NULL) {
                free(items);
                return 1;
            }
            items = grown;
            calls++;
            copies = copies + size;
        }
        items[size] = size;
    }
    printf("%d calls, at most %ld copies\n", calls, copies);
    free(items);
    return 0;
}
