#include <stdio.h>

int main(void) {
    int a[3] = {120, 40, 300};
    int b[3] = {0};

    b = a;
    printf("%d\n", b[0]);
    return 0;
}
