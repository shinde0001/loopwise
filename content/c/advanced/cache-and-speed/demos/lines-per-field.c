#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int id;
    int cents;
    char name[56];
} Record;

/* How many different 64-byte lines hold the addresses from first to first + n * step? */
int lines_touched(const void *first, size_t step, int n, const void *block) {
    int lines = 0;
    long last = -1;
    for (int k = 0; k < n; k++) {
        long line = (long)(((const char *)first + k * step - (const char *)block) / 64);
        if (line != last) {
            lines++;
            last = line;
        }
    }
    return lines;
}

int main(void) {
    enum { N = 1000 };
    Record *records = aligned_alloc(64, N * sizeof *records);
    int *balances = aligned_alloc(64, (N * sizeof *balances + 63) / 64 * 64);
    if (records == NULL || balances == NULL) {
        return 1;
    }
    printf("one record: %zu bytes\n", sizeof(Record));
    printf("sum of the balances in an array of records: %d lines\n", lines_touched(&records[0].cents, sizeof(Record), N, records));
    printf("sum of the balances in an array of balances: %d lines\n", lines_touched(&balances[0], sizeof(int), N, balances));
    free(records);
    free(balances);
    return 0;
}
