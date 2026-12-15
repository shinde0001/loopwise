#include <stdio.h>

int main(void) {
    int one = 1;
    int top = one << 31;
    printf("%d\n", top);
    return 0;
}
