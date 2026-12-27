#include <stdio.h>
#include <string.h>

int main(void) {
    const char *names[3] = {"station", "village", "airport"};
    char word[32];
    float x[3] = {0};
    if (scanf("%31s", word) != 1) {
        return 1;
    }
    for (int i = 0; i < 3; i++) {
        if (strcmp(word, names[i]) == 0) {
            x[i] = 1.0f;
        }
    }
    printf("%s: %.0f %.0f %.0f\n", word, x[0], x[1], x[2]);
    return 0;
}
