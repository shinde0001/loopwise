#include <stdio.h>

struct customer {
    char name[20];
    int state;   // 0 = active, 1 = blocked, 2 = closed
};

int can_withdraw(const struct customer *c) {
    if (c->state == 1 || c->state == 2) {
        return 0;
    }
    return 1;
}

int main(void) {
    struct customer nora = {"Nora", 0};
    struct customer ben = {"Ben", 3};   // 3 = frozen, added last week

    printf("Nora: %d\n", can_withdraw(&nora));
    printf("Ben: %d\n", can_withdraw(&ben));
    return 0;
}
