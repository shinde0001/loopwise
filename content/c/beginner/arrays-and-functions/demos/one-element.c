#include <stdio.h>

void reset(int n) {
    n = 0;
    printf("In the function: %d\n", n);
}

int main(void) {
    int amounts[3] = {120, 40, 300};

    reset(amounts[0]);
    printf("In main: %d\n", amounts[0]);
    return 0;
}
