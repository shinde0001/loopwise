#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Returns a NEW copy of text. The caller owns it and must free it.
// NULL means: no memory.
char *copy_text(const char *text) {
    char *copy = malloc(strlen(text) + 1);
    if (copy == NULL) {
        return NULL;
    }
    strcpy(copy, text);
    return copy;
}

int main(void) {
    char typed[100];
    if (fgets(typed, sizeof typed, stdin) == NULL) {
        return 1;
    }
    int i = 0;
    while (typed[i] != '\0' && typed[i] != '\n') {
        i++;
    }
    typed[i] = '\0';

    char *kept = copy_text(typed);
    if (kept == NULL) {
        printf("Not enough memory\n");
        return 1;
    }
    strcpy(typed, "----");
    printf("Kept: %s (%zu signs)\n", kept, strlen(kept));
    printf("Typed now: %s\n", typed);
    free(kept);
    return 0;
}
