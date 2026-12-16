#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int id;
    int cents;
} Record;

int main(void) {
    enum { COUNT = 1000 };
    Record *records[COUNT];
    int mallocs = 0;
    for (int i = 0; i < COUNT; i++) {
        records[i] = malloc(sizeof *records[i]);
        if (records[i] == NULL) {
            return 1;
        }
        mallocs++;
        records[i]->id = i;
        records[i]->cents = i * 2;
    }
    long long sum = 0;
    for (int i = 0; i < COUNT; i++) {
        sum += records[i]->cents;
    }
    printf("%d blocks, sum %lld\n", mallocs, sum);
    for (int i = 0; i < COUNT; i++) {
        free(records[i]);
    }
    return 0;
}
