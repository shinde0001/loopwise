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
    switch (t->kind) {
    case KIND_WITHDRAWAL:
        printf("withdrawal %d\n", t->data.amount);
        break;
    case KIND_DEPOSIT:
        printf("deposit %d\n", t->data.amount);
        break;
    case KIND_ERROR:
        printf("error %s\n", t->data.code);
        break;
    }
}

int main(void) {
    struct transaction log[20];
    int n = 0;
    char letter = ' ';
    int net = 0;

    scanf("%d", &n);
    if (n > 20) {
        n = 20;
    }
    for (int i = 0; i < n; i++) {
        scanf(" %c", &letter);
        if (letter == 'e') {
            log[i].kind = KIND_ERROR;
            scanf("%7s", log[i].data.code);
        } else {
            log[i].kind = letter == 'w' ? KIND_WITHDRAWAL : KIND_DEPOSIT;
            scanf("%d", &log[i].data.amount);
        }
    }
    for (int i = 0; i < n; i++) {
        show(&log[i]);
        if (log[i].kind == KIND_WITHDRAWAL) {
            net = net - log[i].data.amount;
        } else if (log[i].kind == KIND_DEPOSIT) {
            net = net + log[i].data.amount;
        }
    }
    printf("net %d\n", net);
    return 0;
}
