#include <stdio.h>

int main(void) {
    char name[40] = "";
    char card[13] = "";

    scanf("%39s", name);
    int needed = snprintf(card, sizeof card, "%s", name);

    printf("Card: %s\n", card);
    if (needed > 12) {
        printf("Too long by %d\n", needed - 12);
    }
    return 0;
}
