#include <stdio.h>

void show_fee_50(void) {
    printf("Fee: %d\n", 1 + 50 / 100);
}

void show_fee_200(void) {
    printf("Fee: %d\n", 1 + 200 / 100);
}

void show_fee_700(void) {
    printf("Fee: %d\n", 1 + 700 / 100);
}

int main(void) {
    show_fee_50();
    show_fee_200();
    show_fee_700();
    return 0;
}
