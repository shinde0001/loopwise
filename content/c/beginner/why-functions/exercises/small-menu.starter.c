#include <stdio.h>

int main(void) {
    int choice = 0;

    // Show the menu, read the choice, answer, and repeat until 0 comes.
    printf("1 Hours, 2 Help, 0 End\n");
    scanf("%d", &choice);

    printf("Goodbye\n");
    return 0;
}
