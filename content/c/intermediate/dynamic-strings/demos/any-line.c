#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Reads one line of any length, without the new line.
// The caller owns the result and must free it. NULL: no line, or no memory.
char *read_line(void) {
    int capacity = 8;
    int size = 0;
    char *line = malloc(capacity);
    if (line == NULL) {
        return NULL;
    }
    int c = getchar();
    if (c == EOF) {
        free(line);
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
    char *line = read_line();
    while (line != NULL) {
        printf("%zu signs: %s\n", strlen(line), line);
        free(line);
        line = read_line();
    }
    return 0;
}
