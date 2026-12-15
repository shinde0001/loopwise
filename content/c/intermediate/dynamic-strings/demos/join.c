#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    const char *first = "Nora";
    const char *last = "Lindqvist";

    char *full = malloc(strlen(first) + 1 + strlen(last) + 1);
    if (full == NULL) {
        return 1;
    }
    strcpy(full, first);
    strcat(full, " ");
    strcat(full, last);
    printf("%s (%zu signs)\n", full, strlen(full));
    free(full);
    return 0;
}
