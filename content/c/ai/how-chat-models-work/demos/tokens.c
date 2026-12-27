#include <stdio.h>
#include <string.h>

enum { PIECES = 6 };

static const char *const pieces[PIECES] = {"un", "believ", "able", "bank", "s", " "};

int longest_piece(const char *text) {
    int best = -1;
    for (int i = 0; i < PIECES; i++) {
        size_t length = strlen(pieces[i]);
        if (strncmp(text, pieces[i], length) == 0 && (best < 0 || length > strlen(pieces[best]))) {
            best = i;
        }
    }
    return best;
}

int main(void) {
    const char *text = "unbelievable banks";
    while (*text != '\0') {
        int id = longest_piece(text);
        if (id < 0) {
            printf("no piece fits\n");
            return 1;
        }
        printf("[%s] is token %d\n", pieces[id], id);
        text += strlen(pieces[id]);
    }
    return 0;
}
