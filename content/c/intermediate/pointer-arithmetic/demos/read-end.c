#include <stdio.h>

int main(void) {
    int amounts[4] = {120, 40, 300, 75};
    int *end = amounts + 4;

    printf("%d\n", *end);
    return 0;
}
