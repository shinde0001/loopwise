#include <stdio.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

int main(void) {
    struct customer a = {"Nora", 240, 4711};
    struct customer b = a;

    if (a == b) {
        printf("The same customer\n");
    }
    return 0;
}
