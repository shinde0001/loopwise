#include <stdio.h>

int main(void) {
    int amounts[4] = {120, 40, 300, 75};
    int *p = amounts + 4;

    while (p > amounts) {
        p--;
        printf("%d ", *p);
    }
    printf("\n");
    return 0;
}
