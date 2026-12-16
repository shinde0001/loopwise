#include <limits.h>
#include <stdio.h>

int main(void) {
    int a;
    int b;
    if (scanf("%d %d", &a, &b) != 2) {
        return 1;
    }
    if ((b > 0 && a > INT_MAX - b) || (b < 0 && a < INT_MIN - b)) {
        printf("overflow\n");
    } else {
        printf("fits\n");
    }
    return 0;
}
