#include <stdio.h>
#include <string.h>

// Returns the position of word in the list, or -1 if it is not there.
// The list ends with NULL, like argv.
int find_word(const char **list, const char *word) {
    for (const char **item = list; *item != NULL; item++) {
        if (strcmp(*item, word) == 0) {
            return item - list;
        }
    }
    return -1;
}

int main(void) {
    const char *menu[] = {"balance", "withdraw", "deposit", "quit", NULL};
    char word[20] = "";

    scanf("%19s", word);
    int order = find_word(menu, word);
    if (order < 0) {
        printf("Unknown order\n");
    } else {
        printf("Order %d\n", order);
    }
    return 0;
}
