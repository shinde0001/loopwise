#include <stdio.h>

int median(int a, int b, int c) {
    if (a <= b && b <= c) {
        return b;
    }
    if (c <= b && b <= a) {
        return b;
    }
    if (b <= a && a <= c) {
        return a;
    }
    return c;
}

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("Median: %d\n", median(a, b, c));
    return 0;
}
