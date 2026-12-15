#include <stdio.h>

// Returns the address of the first character in text that is not a space.
const char *skip_spaces(const char *text) {
    while (*text == ' ') {
        text++;
    }
    return text;
}

int main(void) {
    char line[60] = "";

    if (fgets(line, sizeof line, stdin) == NULL) {
        return 0;
    }
    // Removes the Enter at the end of the line.
    for (char *p = line; *p != '\0'; p++) {
        if (*p == '\n') {
            *p = '\0';
        }
    }
    printf("[%s]\n", skip_spaces(line));
    return 0;
}
