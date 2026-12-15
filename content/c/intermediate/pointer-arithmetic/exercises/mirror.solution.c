#include <stdio.h>

// Returns 1 if the text reads the same from both ends, and 0 if not.
int is_mirror(const char *s) {
    const char *left = s;
    const char *right = s;

    while (*right != '\0') {
        right++;
    }
    if (right == s) {
        return 1;
    }
    right--;
    while (left < right) {
        if (*left != *right) {
            return 0;
        }
        left++;
        right--;
    }
    return 1;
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
