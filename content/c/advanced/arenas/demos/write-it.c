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
    Arena a = { malloc(40), 40, 0 };
    if (a.base == NULL) {
        return 1;
    }
    int count = 0;
    while (arena_alloc(&a, sizeof(int), alignof(int)) != NULL) {
        count++;
    }
    printf("%d ints fit, used %zu\n", count, a.used);
    free(a.base);
    return 0;
}
