#include <stdio.h>
#include <stdlib.h>

int main(void) {
    const char *name = "Alexandra Montgomery-Okafor";

    int needed = snprintf(NULL, 0, "Good morning, %s.", name);
    char *greeting = malloc(needed + 1);
    if (greeting == NULL) {
        return 1;
    }
    snprintf(greeting, needed + 1, "Good morning, %s.", name);
    printf("%s\n%d signs\n", greeting, needed);
    free(greeting);
    return 0;
}
