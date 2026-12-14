#include <stdio.h>

int main(void) {
    int amounts[4] = {120, 40, 300, 0};
    int total = 0;

    for (int i = 0; i < 4; i++) {
        total = total + amounts[i];
    }

    printf("Total: %d\n", total);
    return 0;
}
