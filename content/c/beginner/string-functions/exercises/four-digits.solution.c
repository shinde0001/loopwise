#include <ctype.h>
#include <stdio.h>
#include <string.h>

int is_pin(const char text[]) {
    if (strlen(text) != 4) {
        return 0;
    }
    for (int i = 0; i < 4; i++) {
        if (!isdigit((unsigned char)text[i])) {
            return 0;
        }
    }
    return 1;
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
