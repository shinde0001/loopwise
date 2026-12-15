#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer list[] = {{"Nora", 240}, {"Ben", 900}, {"Ada", 75}, {"Tomas", 75}};
    int n = sizeof list / sizeof list[0];

    for (int i = 0; i < n; i++) {
        printf("%-6s %4d\n", list[i].name, list[i].balance);
    }
    return 0;
}
