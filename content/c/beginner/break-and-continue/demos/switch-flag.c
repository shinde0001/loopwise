#include <stdio.h>

int main(void) {
    int key = 0;
    int running = 1;

    while (running == 1 && scanf("%d", &key) == 1) {
        switch (key) {
            case 1:
                printf("Paying\n");
                break;
            case 0:
                printf("Cancel\n");
                running = 0;
                break;
        }
    }

    printf("Please take your card\n");
    return 0;
}
