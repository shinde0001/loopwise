#include <stdio.h>

int main(void) {
    int choice = 0;

    do {
        printf("Choose 1 to 5:\n");
        scanf("%d", &choice);
    } while (choice < 1 || choice > 5);

    printf("You chose %d\n", choice);
    return 0;
}
