#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Returns a new copy of text. The caller owns it and must free it.
char *copy_text(const char *text) {
    char *copy = malloc(strlen(text) + 1);
    if (copy != NULL) {
        strcpy(copy, text);
    }
    return copy;
}

int main(void) {
    char *name = copy_text("Alexandra Montgomery-Okafor");
    if (name == NULL) {
        return 1;
    }
    printf("%s, %zu signs\n", name, strlen(name));
    free(name);
    return 0;
}
