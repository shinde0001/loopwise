#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    int unclear = 0;
    for (int i = 1; i <= n; i++) {
        int a, b, c;
        if (scanf("%d %d %d", &a, &b, &c) != 3) {
            return 1;
        }
        if (a == b || a == c) {
            printf("slip %d: %d\n", i, a);
        } else if (b == c) {
            printf("slip %d: %d\n", i, b);
        } else {
            printf("slip %d: unclear\n", i);
            unclear++;
        }
    }
    printf("unclear %d\n", unclear);
    return 0;
}
