#include <stdio.h>

int main(void) {
    int choice = 0;

    do {
        printf("Choose 1 to 4\n");
        scanf("%d", &choice);
    } while (choice < 1 || choice > 4);

    printf("You chose %d\n", choice);
    return 0;
}
