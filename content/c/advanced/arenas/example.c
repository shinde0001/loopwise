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
    char *c = arena_alloc(&a, sizeof *c, alignof(char));
    int *n = arena_alloc(&a, sizeof *n, alignof(int));
    double *d = arena_alloc(&a, sizeof *d, alignof(double));
    printf("char at %td, int at %td, double at %td\n", (unsigned char *)c - a.base, (unsigned char *)n - a.base, (unsigned char *)d - a.base);
    printf("used %zu of %zu\n", a.used, a.size);
    free(a.base);
    return 0;
}
