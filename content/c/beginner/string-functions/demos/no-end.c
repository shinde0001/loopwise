#include <stdio.h>
#include <string.h>

int main(void) {
    char card[4];

    strncpy(card, "Florian", sizeof card);
    printf("%s\n", card);
    return 0;
}
