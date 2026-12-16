#include <stdalign.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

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

void arena_reset(Arena *a) {
    a->used = 0;
}

char *arena_copy(Arena *a, const char *text) {
    size_t n = strlen(text) + 1;
    char *copy = arena_alloc(a, n, alignof(char));
    if (copy != NULL) {
        memcpy(copy, text, n);
    }
    return copy;
}

int main(void) {
    Arena scratch = { malloc(256), 256, 0 };
    if (scratch.base == NULL) {
        return 1;
    }
    const char *names[] = { "Nora", "Ben", "Alexandra" };
    for (int i = 0; i < 3; i++) {
        char *copy = arena_copy(&scratch, names[i]);
        int *fees = arena_alloc(&scratch, 4 * sizeof *fees, alignof(int));
        if (copy == NULL || fees == NULL) {
            return 1;
        }
        printf("%s: used %zu\n", copy, scratch.used);
        arena_reset(&scratch);
    }
    printf("after the loop: used %zu\n", scratch.used);
    free(scratch.base);
    return 0;
}
