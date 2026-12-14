#include <stdio.h>

int main(void) {
    int amounts[5] = {120, 40, 300, 0, 75};
    int top = 0;

    for (int i = 1; i < 5; i++) {
        if (amounts[i] > amounts[top]) {
            top = i;
        }
    }

    printf("Largest: %d on day %d\n", amounts[top], top + 1);
    return 0;
}
