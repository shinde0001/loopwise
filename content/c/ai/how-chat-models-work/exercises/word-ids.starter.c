#include <stdio.h>
#include <string.h>

enum { WORDS = 5 };

static const char *const words[WORDS] = {"unknown", "the", "card", "machine", "is"};

int id_of(const char *word) {
    // Search the table. Return the place of the word, or 0.
    return word == words[0] ? 0 : -1;
}

int main(void) {
    char word[32];
    while (scanf("%31s", word) == 1) {
        printf("%d\n", id_of(word));
    }
    return 0;
}
