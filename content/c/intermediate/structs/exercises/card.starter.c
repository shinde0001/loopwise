#include <stdio.h>

struct customer {
    char name[20];
    // Add the members balance and pin here.
};

int main(void) {
    struct customer c;
    int amount = 0;

    scanf("%19s", c.name);
    // Read the balance, the PIN and the amount.
    // Take the amount from the balance, and print the result.
    printf("%s: 0\n", c.name);
    return 0;
}
