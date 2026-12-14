#include <stdio.h>

int main(void) {
    char name[40] = "";
    char card[5] = "";

    scanf("%39s", name);
    int needed = snprintf(card, sizeof card, "%s", name);

    printf("card: %s\n", card);
    if (needed >= (int)sizeof card) {
        printf("Cut! The name needs %d letters\n", needed);
    }
    return 0;
}
