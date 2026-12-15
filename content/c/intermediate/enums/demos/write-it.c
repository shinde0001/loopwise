#include <stdio.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED };

int main(void) {
    enum card_state s = CARD_ACTIVE;

    switch (s) {
    case CARD_ACTIVE:
        printf("Welcome\n");
        break;
    case CARD_BLOCKED:
        printf("Please call us\n");
        break;
    case CARD_CLOSED:
        printf("This card is closed\n");
        break;
    }
    return 0;
}
