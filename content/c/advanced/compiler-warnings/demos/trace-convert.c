#include <stdio.h>
#include <stddef.h>

int main(void) {
    int debt = -1;
    size_t cash = 3;
    size_t converted = (size_t)debt;
    printf("%zu\n", converted);
    if (converted < cash) {
        printf("smaller\n");
    } else {
        printf("not smaller\n");
    }
    return 0;
}
