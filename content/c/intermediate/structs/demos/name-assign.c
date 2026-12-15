#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer a = {"Nora", 240};

    a.name = "Ben";
    printf("%s\n", a.name);
    return 0;
}
