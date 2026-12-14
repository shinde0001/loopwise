#include <stdio.h>

void show_fee(int amount) {
    printf("Fee: %d\n", 1 + amount / 100);
}

int main(void) {
    show_fee(50);
    show_fee(200);
    show_fee(500 + 200);
    return 0;
}
