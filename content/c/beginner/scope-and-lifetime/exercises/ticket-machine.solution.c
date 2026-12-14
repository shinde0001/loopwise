#include <stdio.h>

int next_ticket(void) {
    static int last = 0;
    last = last + 1;
    if (last > 5) {
        last = 1;
    }
    return last;
}

int main(void) {
    int customers = 0;
    scanf("%d", &customers);

    for (int i = 1; i <= customers; i++) {
        printf("Ticket %d\n", next_ticket());
    }
    return 0;
}
