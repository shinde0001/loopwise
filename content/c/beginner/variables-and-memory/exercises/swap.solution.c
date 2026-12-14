#include <stdio.h>

int main(void) {
    int left = 10;
    int right = 99;
    int spare = left;

    left = right;
    right = spare;

    printf("left: %d\n", left);
    printf("right: %d\n", right);
    return 0;
}
