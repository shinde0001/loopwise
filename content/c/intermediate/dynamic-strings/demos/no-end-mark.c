#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    const char *typed = "Nora";
    char *name = malloc(strlen(typed));
    if (name == NULL) {
        return 1;
    }
    strcpy(name, typed);
    printf("%s\n", name);
    free(name);
    return 0;
}
