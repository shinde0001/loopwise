#include <stdio.h>

int main(void) {
    int amounts[4] = {120, 40, 300, 75};
    int total = 0;

    for (int *p = amounts; p < amounts + 4; p++) {
        total = total + *p;
    }
    printf("%d\n", total);
    return 0;
}
