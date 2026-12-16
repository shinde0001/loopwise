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
    int *balance = arena_alloc(&a, sizeof *balance, alignof(int));
    *balance = 240;
    a.used = 0;
    int *fee = arena_alloc(&a, sizeof *fee, alignof(int));
    *fee = 5;
    printf("balance shows %d\n", *balance);
    free(a.base);
    return 0;
}
