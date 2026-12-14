#include <stdio.h>

int main(void) {
    int balance = 100;
    int choice = 0;

    do {
        printf("1 balance, 2 take out 20, 0 end\n");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
                printf("Balance: %d\n", balance);
                break;
            case 2:
                balance = balance - 20;
                printf("Here are your 20\n");
                break;
            case 0:
                printf("Goodbye\n");
                break;
            default:
                printf("There is no choice %d\n", choice);
                break;
        }
    } while (choice != 0);

    return 0;
}
