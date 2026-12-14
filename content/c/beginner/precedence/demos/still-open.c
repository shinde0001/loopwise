#include <stdio.h>

int main(void) {
    int i = 5;
    int n = (i++) + i;

    printf("%d\n", n);
    return 0;
}
