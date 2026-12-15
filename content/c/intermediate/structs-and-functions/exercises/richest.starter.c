#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

// 1. Give struct customer the short name Customer.
// 2. Write: const Customer *richer(const Customer *a, const Customer *b)
//    It returns the address of the customer with more money,
//    and a when both have the same balance.

int main(void) {
    struct customer list[3] = {0};

    for (int i = 0; i < 3; i++) {
        scanf("%19s %d", list[i].name, &list[i].balance);
    }
    // Find the richest of the three with richer, and print the name.
    printf("%s\n", list[0].name);
    return 0;
}
