#include <stdio.h>

const int limit = 500;

int next_ticket(void) {
    static int last = 100;
    last = last + 1;
    return last;
}

void serve(int amount) {
    int ticket = next_ticket();
    printf("Ticket %d: ", ticket);
    if (amount > limit) {
        int too_much = amount - limit;
        printf("%d too much\n", too_much);
        return;
    }
    printf("%d paid out\n", amount);
}

int main(void) {
    serve(200);
    serve(650);
    return 0;
}
