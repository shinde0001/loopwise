#include <stdio.h>

int fee = 2;

void show_advert(void) {
    fee = 0;
    printf("Today: new cards without a fee!\n");
}

int main(void) {
    printf("Fee: %d\n", fee);
    show_advert();
    printf("Fee: %d\n", fee);
    return 0;
}
