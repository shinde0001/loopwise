#include <stdio.h>

int main(void) {
    char name[40] = "";
    char card[13] = "";

    scanf("%39s", name);
    // Copy name into card, safely. Keep the number that snprintf gives back.

    printf("Card: %s\n", card);
    // If the name was cut, say by how many signs it is too long.

    return 0;
}
