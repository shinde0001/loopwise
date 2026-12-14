#include <stdio.h>

int main(void) {
    int choice = 0;
    int got = 0;

    do {
        printf("Choose 1 to 5:\n");
        got = scanf("%d", &choice);
    } while (got == 1 && (choice < 1 || choice > 5));

    if (got == 1) {
        printf("You chose %d\n", choice);
    } else {
        printf("That is not a number. Please start again.\n");
    }
    return 0;
}
