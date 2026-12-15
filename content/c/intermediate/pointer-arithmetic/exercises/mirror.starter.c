#include <stdio.h>

// Returns 1 if the text reads the same from both ends, and 0 if not.
int is_mirror(const char *s) {

    return 0;
}

int main(void) {
    char pin[20] = "";

    scanf("%19s", pin);
    if (is_mirror(pin)) {
        printf("%s is a mirror\n", pin);
    } else {
        printf("%s is not a mirror\n", pin);
    }
    return 0;
}
