#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *fees = NULL;
    int size = 0;
    int capacity = 0;
    for (int day = 1; day <= 10; day++) {
        if (size == capacity) {
            int bigger = capacity == 0 ? 2 : capacity * 2;
            int *grown = realloc(fees, bigger * sizeof *grown);
            if (grown == NULL) {
                free(fees);
                return 1;
            }
            fees = grown;
            capacity = bigger;
        }
        fees[size] = day * 3;
        size++;
    }
    printf("%d fees, room for %d, last %d\n", size, capacity, fees[size - 1]);
    free(fees);
    return 0;
}
