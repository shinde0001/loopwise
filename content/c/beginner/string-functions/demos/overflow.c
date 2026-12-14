#include <stdio.h>
#include <string.h>

int main(void) {
    char card[5] = "";
    char pin[5] = "4711";

    strcpy(card, "Ben");
    strcpy(card, "Florian");
    printf("pin: %s\n", pin);
    return 0;
}
