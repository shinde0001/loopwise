#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer list[] = {{"Nora", 240}, {"Ben", 900}, {"Ada", 75}};
    int n = sizeof list / sizeof list[0];
    int total = 0;

    for (int i = 0; i < n; i++) {
        total = total + list[i].balance;
    }
    printf("Total: %d\n", total);
    return 0;
}
