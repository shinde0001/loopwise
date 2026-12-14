#include <stdio.h>

void twice(int n) {
    printf("%d\n", 2 * n);
}

int main(void) {
    int x = 0;

    x = twice(5) + 1;
    printf("%d\n", x);
    return 0;
}
