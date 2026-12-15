#include <stdio.h>

enum kind { KIND_WITHDRAWAL, KIND_DEPOSIT, KIND_ERROR };

struct transaction {
    enum kind kind;
    union {
        int amount;
        char code[8];
    } data;
};

void show(const struct transaction *t) {
    // Print the transaction, with a switch over t->kind.
}

int main(void) {
    struct transaction log[20];
    int n = 0;
    char letter = ' ';

    scanf("%d", &n);
    for (int i = 0; i < n && i < 20; i++) {
        scanf(" %c", &letter);
        // w: read an amount, d: read an amount, e: read a code.
    }
    // Show every transaction, then the line with the net change.
    return 0;
}
