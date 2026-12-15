#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_name(const void *a, const void *b) {
    const char *const *x = a;
    const char *const *y = b;
    return strcmp(*x, *y);
}

int main(void) {
    const char *names[4] = {"Nora", "Ben", "Tomas", "Ada"};

    qsort(names, 4, sizeof names[0], by_name);
    printf("%s %s %s %s\n", names[0], names[1], names[2], names[3]);
    return 0;
}
