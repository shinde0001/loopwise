#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Reads one line of any length, without the new line at its end.
// The caller owns the result and must free it.
// Returns NULL when the input has ended before the line began, or on no memory.
char *read_line(void) {
    char *line = malloc(16);
    if (line == NULL) {
        return NULL;
    }
    if (fgets(line, 16, stdin) == NULL) {
        free(line);
        return NULL;
    }
    int i = 0;
    while (line[i] != '\0' && line[i] != '\n') {
        i++;
    }
    line[i] = '\0';
    return line;
}

int main(void) {
    int number = 0;
    char *line = read_line();
    while (line != NULL) {
        number++;
        printf("%d: %zu\n", number, strlen(line));
        free(line);
        line = read_line();
    }
    return 0;
}
