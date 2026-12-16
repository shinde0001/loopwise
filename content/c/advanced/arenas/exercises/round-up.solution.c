#include <stdio.h>

size_t align_up(size_t n, size_t align) {
    return (n + align - 1) & ~(align - 1);
}

int main(void) {
    int count;
    if (scanf("%d", &count) != 1) {
        return 1;
    }
    for (int i = 0; i < count; i++) {
        size_t n;
        size_t align;
        if (scanf("%zu %zu", &n, &align) != 2) {
            return 1;
        }
        printf("%zu\n", align_up(n, align));
    }
    return 0;
}
