#include <stdio.h>

int main(void) {
    int key = 0;
    scanf("%d", &key);

    switch (key) {
        case 1:
            printf("Balance\n");
            break;
        case 2:
            printf("Withdrawal\n");
            break;
        case 3:
            printf("Receipt\n");
            break;
        default:
            printf("Unknown key\n");
    }
    return 0;
}
