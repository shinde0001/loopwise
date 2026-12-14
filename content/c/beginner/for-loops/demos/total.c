#include <stdio.h>

int main(void) {
    int total = 0;

    for (int day = 1; day <= 4; day++) {
        total = total + day;
    }

    printf("Total: %d\n", total);
    return 0;
}
