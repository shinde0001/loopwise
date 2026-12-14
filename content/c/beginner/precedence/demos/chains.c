#include <stdio.h>

int main(void) {
    int a = 100 - 30 - 20;
    int b = 100 - (30 - 20);
    int c = 280 / 50 * 50;
    int d = 280 * 50 / 50;

    printf("%d %d %d %d\n", a, b, c, d);
    return 0;
}
