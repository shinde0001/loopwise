#include <stdio.h>
#include <string.h>

enum { WORDS = 5 };

static const char *const words[WORDS] = {"unknown", "the", "card", "machine", "is"};

int id_of(const char *word) {
    for (int i = 1; i < WORDS; i++) {
        if (strcmp(word, words[i]) == 0) {
            return i;
        }
    }
    return 0;
}

int main(void) {
    char word[32];
    while (scanf("%31s", word) == 1) {
        printf("%d\n", id_of(word));
    }
    return 0;
}
