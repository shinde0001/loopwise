#include <stdio.h>

int main(void) {
    char name[] = "Jürgen";
    int bytes = 0;

    while (name[bytes] != '\0') {
        bytes++;
    }
    printf("%s: %d bytes\n", name, bytes);
    return 0;
}
