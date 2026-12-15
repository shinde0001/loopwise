#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Returns a NEW text: last, a comma, a space, then first. Example: "Lind, Nora".
// It has exactly the room it needs. The caller owns it and must free it.
char *join(const char *first, const char *last) {
    char *full = malloc(strlen(last) + 2 + strlen(first) + 1);
    if (full == NULL) {
        return NULL;
    }
    strcpy(full, last);
    strcat(full, ", ");
    strcat(full, first);
    return full;
}

int main(void) {
    char first[100];
    char last[100];
    if (scanf("%99s %99s", first, last) != 2) {
        return 1;
    }
    char *full = join(first, last);
    if (full == NULL) {
        printf("Not enough memory\n");
        return 1;
    }
    printf("%s|%zu\n", full, strlen(full));
    free(full);
    return 0;
}
