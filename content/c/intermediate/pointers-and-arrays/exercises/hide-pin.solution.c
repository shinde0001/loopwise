#include <stdio.h>

void hide(char *text) {
    for (char *p = text; *p != '\0'; p++) {
        *p = '*';
    }
}

int main(void) {
    char pin[] = "4711";

    printf("PIN: %s\n", pin);
    hide(pin);
    printf("PIN: %s\n", pin);
    return 0;
}
