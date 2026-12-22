#include <stdio.h>

enum kind { WITHDRAWAL, DEPOSIT, TRANSFER };

static int fee_for(enum kind k) {
    switch (k) {
    case WITHDRAWAL:
        return 2;
    case DEPOSIT:
        return 0;
    }
    return -1;
}

int main(void) {
    printf("%d %d %d\n", fee_for(WITHDRAWAL), fee_for(DEPOSIT), fee_for(TRANSFER));
    return 0;
}
