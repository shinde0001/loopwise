#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer list[3] = {{"Nora", 240}, {"Ben", 900}, {"Ada", 75}};

    printf("One customer: %zu bytes\n", sizeof list[0]);
    printf("The array:    %zu bytes\n", sizeof list);
    for (int i = 0; i < 3; i++) {
        printf("list[%d] at %p\n", i, (void *)&list[i]);
    }
    return 0;
}
