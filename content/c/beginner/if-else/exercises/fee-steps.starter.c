#include <stdio.h>

int main(void) {
    int amount = 0;
    int values = scanf("%d", &amount);

    // values is 1 if a whole number was read.
    printf("Values read: %d\n", values);
    printf("Fee: %d\n", 2);
    return 0;
}
