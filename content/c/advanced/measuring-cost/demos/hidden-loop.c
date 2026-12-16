#include <stdio.h>

long steps = 0;

int length(const char *text) {
    int n = 0;
    while (text[n] != '\0') {
        steps++;
        n++;
    }
    return n;
}

int spaces_slow(const char *text) {
    int spaces = 0;
    for (int i = 0; i < length(text); i++) {
        if (text[i] == ' ') {
            spaces++;
        }
    }
    return spaces;
}

int spaces_fast(const char *text) {
    int spaces = 0;
    int n = length(text);
    for (int i = 0; i < n; i++) {
        if (text[i] == ' ') {
            spaces++;
        }
    }
    return spaces;
}

int main(void) {
    const char *text = "the quick brown fox jumps over the lazy dog";
    steps = 0;
    spaces_slow(text);
    printf("calling length in the condition: %ld steps\n", steps);
    steps = 0;
    spaces_fast(text);
    printf("calling length once: %ld steps\n", steps);
    return 0;
}
