#include <stdio.h>

int next_ticket(void) {
    static int last = 100;
    last = last + 1;
    return last;
}

int main(void) {
    printf("Ticket %d\n", next_ticket());
    printf("Ticket %d\n", next_ticket());
    printf("Ticket %d\n", next_ticket());
    return 0;
}
