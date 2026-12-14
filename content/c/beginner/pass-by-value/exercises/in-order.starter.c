#include <stdio.h>

void sort(int a, int b) {
    if (a > b) {
        int spare = a;
        a = b;
        b = spare;
    }
}

int main(void) {
    int a = 0;
    int b = 0;

    scanf("%d %d", &a, &b);
    sort(a, b);
    printf("%d %d\n", a, b);
    return 0;
}
