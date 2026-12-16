#include <stdio.h>

int main(void) {
    int negative = -8;
    printf("%zu %zu %d\n", sizeof(int), sizeof(long), negative >> 1);
    return 0;
}
