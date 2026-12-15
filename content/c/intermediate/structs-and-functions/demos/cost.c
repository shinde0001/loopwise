#include <stdio.h>

struct record {
    char history[4000];
    int balance;
};

int by_copy(struct record r) {
    return r.balance;
}

int by_address(const struct record *r) {
    return r->balance;
}

int main(void) {
    struct record r = {.balance = 240};

    printf("A copy:     %zu bytes\n", sizeof r);
    printf("An address: %zu bytes\n", sizeof &r);
    printf("%d %d\n", by_copy(r), by_address(&r));
    return 0;
}
