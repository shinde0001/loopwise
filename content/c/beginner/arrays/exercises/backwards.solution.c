#include <stdio.h>

int main(void) {
    int amounts[5] = {0};

    for (int i = 0; i < 5; i++) {
        scanf("%d", &amounts[i]);
    }
    for (int i = 4; i >= 0; i--) {
        printf("%d\n", amounts[i]);
    }
    return 0;
}
