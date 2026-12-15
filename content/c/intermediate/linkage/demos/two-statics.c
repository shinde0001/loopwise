#include <stdio.h>

static int total = 0;

int add_fee(int fee) {
    static int calls = 0;
    calls = calls + 1;
    total = total + fee;
    return calls;
}

int main(void) {
    add_fee(25);
    add_fee(50);
    int calls = add_fee(25);
    printf("%d calls, %d cents\n", calls, total);
    return 0;
}
