#include <stdio.h>

int main(void) {
    int age = 16;
    int price = age < 18 ? 5 : 9;

    printf("Ticket: %d\n", price);
    return 0;
}
