#include <stdio.h>

int main(void) {
    int total = add(200, 3);
    show_total(total);
    return 0;
}

int add(int a, int b) {
    return a + b;
}

void show_total(int total) {
    printf("Total: %d\n", total);
}
