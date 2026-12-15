#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer list[10];
    int n = 0;

    scanf("%d", &n);
    // Read n customers into list, each with a name and a balance.
    // Then print the total and the name of the customer with the smallest balance.
    printf("Total: 0\n");
    return 0;
}
