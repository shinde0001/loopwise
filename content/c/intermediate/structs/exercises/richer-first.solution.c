#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer first = {0};
    struct customer second = {0};

    scanf("%19s %d", first.name, &first.balance);
    scanf("%19s %d", second.name, &second.balance);
    if (second.balance > first.balance) {
        struct customer spare = first;
        first = second;
        second = spare;
    }

    printf("%s %d\n", first.name, first.balance);
    printf("%s %d\n", second.name, second.balance);
    return 0;
}
