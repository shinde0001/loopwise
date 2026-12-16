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
    int count;
    if (scanf("%d", &count) != 1) {
        return 1;
    }
    for (int i = 0; i < count; i++) {
        size_t size;
        size_t align;
        if (scanf("%zu %zu", &size, &align) != 2) {
            return 1;
        }
        unsigned char *p = arena_alloc(&a, size, align);
        if (p == NULL) {
            printf("full\n");
        } else {
            printf("at %td\n", p - a.base);
        }
    }
    free(a.base);
    return 0;
}
