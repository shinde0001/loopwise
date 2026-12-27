#include <stdio.h>

int main(void) {
    float x = 0.1f;
    printf("x == 0.1  is %d\n", x == 0.1);
    printf("x == 0.1f is %d\n", x == 0.1f);
    printf("size of 0.1 is %zu, size of 0.1f is %zu\n", sizeof 0.1, sizeof 0.1f);
    return 0;
}
