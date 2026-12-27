#include <stdio.h>

int predict(int x, int cut) {
    return x > cut ? 1 : 0;
}

int main(void) {
    int cut, a, b, c;
    if (scanf("%d %d %d %d", &cut, &a, &b, &c) != 4) return 1;
    printf("%d -> %d\n", a, predict(a, cut));
    printf("%d -> %d\n", b, predict(b, cut));
    printf("%d -> %d\n", c, predict(c, cut));
    return 0;
}
