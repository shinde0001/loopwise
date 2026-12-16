#include <stdalign.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    unsigned char *base;
    size_t size;
    size_t used;
} Arena;

void *arena_alloc(Arena *a, size_t size, size_t align) {
    size_t at = (a->used + align - 1) & ~(align - 1);
    if (at > a->size || size > a->size - at) {
        return NULL;
    }
    a->used = at + size;
    return a->base + at;
}

int main(void) {
    Arena a = { malloc(64), 64, 0 };
    if (a.base == NULL) {
        return 1;
    }
    int *fees = arena_alloc(&a, 2 * sizeof *fees, alignof(int));
    int *limit = arena_alloc(&a, sizeof *limit, alignof(int));
    if (fees == NULL || limit == NULL) {
        return 1;
    }
    *limit = 500;
    fees[2] = 99;
    printf("limit is %d\n", *limit);
    free(a.base);
    return 0;
}
