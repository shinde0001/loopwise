#include <stdio.h>
#include <string.h>

void mask(char *card, int keep) {
    char *end = card + strlen(card);

    for (char *p = card; p < end - keep; p++) {
        *p = '*';
    }
}

int main(void) {
    char card[] = "4711222233334444";

    mask(card, 4);
    printf("%s\n", card);
    return 0;
}
