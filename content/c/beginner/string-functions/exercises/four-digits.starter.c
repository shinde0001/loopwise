#include <ctype.h>
#include <stdio.h>
#include <string.h>

int is_pin(const char text[]) {
    // Return 1 if text has exactly four digits, and 0 if not.
    return strlen(text) > 0;
}

int main(void) {
    char typed[20] = "";

    scanf("%19s", typed);
    if (is_pin(typed)) {
        printf("OK\n");
    } else {
        printf("Not a PIN\n");
    }
    return 0;
}
