#include <stdio.h>

// Returns the address of the first c in text, or NULL if there is none.
const char *find_char(const char *text, char c) {
    for (const char *p = text; *p != '\0'; p++) {
        if (*p == c) {
            return p;
        }
    }
    return NULL;
}

int main(void) {
    char address[40] = "";

    scanf("%39s", address);
    const char *at = find_char(address, '@');
    if (at == NULL) {
        printf("No @ in the address\n");
    } else {
        printf("Domain: %s\n", at + 1);
    }
    return 0;
}
