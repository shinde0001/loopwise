#include <stdio.h>

enum card_state { ACTIVE, BLOCKED, CLOSED };
enum machine_state { READY, ACTIVE, OFFLINE };

int main(void) {
    printf("%d\n", ACTIVE);
    return 0;
}
