#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Reads one line of any length, without the new line at its end.
// The caller owns the result and must free it.
// Returns NULL when the input has ended before the line began, or on no memory.
char *read_line(void) {
    int c = getchar();
    if (c == EOF) {
        return NULL;
    }
    int capacity = 16;
    int size = 0;
    char *line = malloc(capacity);
    if (line == NULL) {
        return NULL;
    }
    while (c != EOF && c != '\n') {
        if (size + 1 == capacity) {
            char *grown = realloc(line, 2 * capacity);
            if (grown == NULL) {
                free(line);
                return NULL;
            }
            line = grown;
            capacity = 2 * capacity;
        }
        line[size] = (char)c;
        size++;
        c = getchar();
    }
    line[size] = '\0';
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
