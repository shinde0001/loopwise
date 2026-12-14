#include <stdio.h>

int main(void) {
    int left = 10;
    int right = 99;

    printf("left:  %p\n", (void *)&left);
    printf("right: %p\n", (void *)&right);
    return 0;
}
