#include <stdio.h>

int main(void) {
    do {
        int choice = 0;
        printf("Choose 1 to 5:\n");
        scanf("%d", &choice);
    } while (choice < 1 || choice > 5);

    printf("Thank you\n");
    return 0;
}
