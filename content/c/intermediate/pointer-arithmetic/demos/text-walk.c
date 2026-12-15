#include <stdio.h>

int main(void) {
    char name[20] = "Nora";
    const char *c = name;

    while (*c != '\0') {
        c++;
    }
    printf("%td\n", c - name);
    return 0;
}
