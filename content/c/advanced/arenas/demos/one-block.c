#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int id;
    int cents;
} Record;

int main(void) {
    enum { COUNT = 1000 };
    Record *records = malloc(COUNT * sizeof *records);
    if (records == NULL) {
        return 1;
    }
    for (int i = 0; i < COUNT; i++) {
        records[i].id = i;
        records[i].cents = i * 2;
    }
    long long sum = 0;
    for (int i = 0; i < COUNT; i++) {
        sum += records[i].cents;
    }
    printf("1 block, sum %lld\n", sum);
    free(records);
    return 0;
}
