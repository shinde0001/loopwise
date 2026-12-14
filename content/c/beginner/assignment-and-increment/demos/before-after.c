#include <stdio.h>

int main(void) {
    int i = 5;
    int n = 0;

    n = i++;
    n = ++i;
    i--;
    printf("i: %d, n: %d\n", i, n);
    return 0;
}
