#include <stdio.h>
#include <string.h>

int main(void) {
    const char *names[3] = {"station", "village", "airport"};
    char word[32];
    float x[3] = {0};
    if (scanf("%31s", word) != 1) {
        return 1;
    }
    /* Put a 1 at the position of the word. */

    printf("%s: %.0f %.0f %.0f\n", names[0], x[0], x[1], x[2]);
    return 0;
}
