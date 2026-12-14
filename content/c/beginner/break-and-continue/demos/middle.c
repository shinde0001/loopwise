#include <stdio.h>

int main(void) {
    int amount = 0;

    while (1) {
        printf("How much? (0 to end)\n");
        if (scanf("%d", &amount) != 1 || amount == 0) {
            break;
        }
        printf("Here are your %d\n", amount);
    }

    printf("Goodbye\n");
    return 0;
}
