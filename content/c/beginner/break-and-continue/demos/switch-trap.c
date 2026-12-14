#include <stdio.h>

int main(void) {
    int key = 0;

    while (scanf("%d", &key) == 1) {
        switch (key) {
            case 1:
                printf("Paying\n");
                break;
            case 0:
                printf("Cancel\n");
                break;
        }
    }

    printf("Please take your card\n");
    return 0;
}
