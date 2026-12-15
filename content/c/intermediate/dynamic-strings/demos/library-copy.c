#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char *name = strdup("Nora");
    if (name == NULL) {
        return 1;
    }
    printf("%s\n", name);
    free(name);
    return 0;
}
