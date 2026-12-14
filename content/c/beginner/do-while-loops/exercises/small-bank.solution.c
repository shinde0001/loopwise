#include <stdio.h>

int main(void) {
    int balance = 0;
    int choice = 0;

    do {
        printf("Your choice:\n");
        scanf("%d", &choice);

        if (choice == 1) {
            int amount = 0;
            scanf("%d", &amount);
            balance = balance + amount;
        } else if (choice == 2) {
            printf("Balance: %d\n", balance);
        } else if (choice == 0) {
            printf("Goodbye\n");
        } else {
            printf("Unknown choice\n");
        }
    } while (choice != 0);

    return 0;
}
