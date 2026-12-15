#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer list[20];
    int n = 0;

    scanf("%d", &n);
    for (int i = 0; i < n && i < 20; i++) {
        scanf("%19s %d", list[i].name, &list[i].balance);
    }
    // Print the customers sorted by name, without changing list.
    // Then print the line ---, and list in its original order.
    for (int i = 0; i < n && i < 20; i++) {
        printf("%s %d\n", list[i].name, list[i].balance);
    }
    return 0;
}
