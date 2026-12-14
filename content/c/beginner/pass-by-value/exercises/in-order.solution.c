#include <stdio.h>

int smaller(int a, int b) {
    if (a < b) {
        return a;
    }
    return b;
}

int larger(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

int main(void) {
    int a = 0;
    int b = 0;

    scanf("%d %d", &a, &b);
    printf("%d %d\n", smaller(a, b), larger(a, b));
    return 0;
}
