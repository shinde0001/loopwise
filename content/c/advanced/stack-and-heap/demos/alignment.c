#include <stdalign.h>
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    char *a = malloc(1);
    char *b = malloc(3);
    char *c = malloc(20);
    if (a == NULL || b == NULL || c == NULL) {
        return 1;
    }
    printf("%zu\n", alignof(max_align_t));
    printf("%zu %zu %zu\n", (uintptr_t)a % alignof(max_align_t), (uintptr_t)b % alignof(max_align_t), (uintptr_t)c % alignof(max_align_t));
    free(a);
    free(b);
    free(c);
    return 0;
}
