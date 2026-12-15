#include <stdio.h>

int count_char(const char *text, char c) {
    int found = 0;

    for (const char *p = text; *p != '\0'; p++) {
        if (*p == c) {
            found++;
        }
    }
    return found;
}

int main(void) {
    const char *message = "Please take your card";
    char name[] = "Anna";

    printf("%d %d\n", count_char(message, 'a'), count_char(name, 'n'));
    return 0;
}
