#include <stdio.h>

int main(void) {
    int key = 0;
    scanf("%d", &key);

    switch (key) {
        case 1:
            printf("Balance\n");
        case 2:
            printf("Withdrawal\n");
        case 3:
            printf("Receipt\n");
    }
    return 0;
}
