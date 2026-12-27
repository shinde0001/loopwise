#include <stdio.h>
#include <stdbool.h>

/* Two boxes on the slip hold the same amount, written twice. No model is needed to compare them. */
bool amounts_agree(long first, long second) {
    return first == second && first > 0;
}

int main(void) {
    printf("170 and 170: %s\n", amounts_agree(170, 170) ? "book it" : "ask the customer");
    printf("170 and 110: %s\n", amounts_agree(170, 110) ? "book it" : "ask the customer");
    return 0;
}
