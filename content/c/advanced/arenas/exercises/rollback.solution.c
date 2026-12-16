#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    unsigned char *base;
    size_t size;
    size_t used;
} Arena;

void *arena_alloc(Arena *a, size_t size) {
    if (size > a->size - a->used) {
        return NULL;
    }
    void *p = a->base + a->used;
    a->used += size;
    return p;
}

size_t arena_mark(const Arena *a) {
    return a->used;
}

void arena_rollback(Arena *a, size_t mark) {
    if (mark <= a->used) {
        a->used = mark;
    }
}

int main(void) {
    Arena a = { malloc(100), 100, 0 };
    if (a.base == NULL) {
        return 1;
    }
    size_t marks[8];
    int depth = 0;
    char command[16];
    while (scanf("%15s", command) == 1) {
        if (strcmp(command, "alloc") == 0) {
            size_t size;
            if (scanf("%zu", &size) != 1) {
                break;
            }
            if (arena_alloc(&a, size) == NULL) {
                printf("full, ");
            }
        } else if (strcmp(command, "mark") == 0 && depth < 8) {
            marks[depth++] = arena_mark(&a);
        } else if (strcmp(command, "rollback") == 0 && depth > 0) {
            arena_rollback(&a, marks[--depth]);
        }
        printf("used %zu\n", a.used);
    }
    free(a.base);
    return 0;
}
