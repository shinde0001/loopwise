#include <stdio.h>

int main(void) {
    int number = 0;

    scanf("%d", &number);
    printf("Ticket %d\n", number++);
    printf("Ticket %d\n", number++);
    printf("Next: %d\n", number);
    return 0;
}
