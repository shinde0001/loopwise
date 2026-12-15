#include <stdio.h>

int main(void) {
    int amounts[4] = {120, 40, 300, 75};
    int *p = amounts + 1;

    p = p + sizeof(int);
    printf("%d\n", *p);
    return 0;
}
