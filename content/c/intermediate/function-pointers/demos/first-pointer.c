#include <stdio.h>

int add_fee(int amount) {
    return amount + 2;
}

int double_it(int amount) {
    return amount * 2;
}

int main(void) {
    int (*change)(int) = add_fee;

    printf("%d\n", change(100));
    change = double_it;
    printf("%d\n", change(100));
    printf("%d\n", (*change)(5));
    return 0;
}
