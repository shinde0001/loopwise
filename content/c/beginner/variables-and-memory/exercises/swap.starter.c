#include <stdio.h>

int main(void) {
    int left = 10;
    int right = 99;

    left = right;
    right = left;

    printf("left: %d\n", left);
    printf("right: %d\n", right);
    return 0;
}
