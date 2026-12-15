#include <stdio.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer list[2] = {{"Nora", 240}, {"Ben", 900}};

    for (int i = 0; i < 2; i++) {
        struct customer c = list[i];
        if (strcmp(c.name, "Ben") == 0) {
            c.balance = 0;
        }
    }
    printf("%s %d\n", list[1].name, list[1].balance);
    return 0;
}
