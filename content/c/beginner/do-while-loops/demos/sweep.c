#include <stdio.h>

int main(void) {
    int choice = 0;

    printf("Choose 1 to 5:\n");
    if (scanf("%d", &choice) != 1) {
        char sign = ' ';
        int got = 0;

        do {
            got = scanf("%c", &sign);
        } while (got == 1 && sign != '\n');

        printf("Please type a number:\n");
        scanf("%d", &choice);
    }

    printf("You chose %d\n", choice);
    return 0;
}
