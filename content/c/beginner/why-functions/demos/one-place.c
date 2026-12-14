#include <stdio.h>

void show_fee_rule(void) {
    printf("Fee: 1, and 1 more for every full 100\n");
}

int main(void) {
    show_fee_rule();    // the screen
    show_fee_rule();    // the receipt
    show_fee_rule();    // the help page
    show_fee_rule();    // the evening report
    return 0;
}
