#include <stdio.h>

int main(void) {
    int a = 0;
    int b = 0;
    int c = 0;
    scanf("%d %d %d", &a, &b, &c);

    int low = (a < 50) + (b < 50) + (c < 50);

    printf("Low boxes: %d\n", low);
    return 0;
}
