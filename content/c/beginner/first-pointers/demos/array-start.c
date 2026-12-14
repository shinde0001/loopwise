#include <stdio.h>

int main(void) {
    int boxes[3] = {40, 50, 60};
    int *p = boxes;

    printf("%d %d %d\n", *p, p[2], boxes[2]);
    *p = 45;
    printf("%d\n", boxes[0]);
    return 0;
}
