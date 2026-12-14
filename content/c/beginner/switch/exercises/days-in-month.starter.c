#include <stdio.h>

int main(void) {
    int month = 0;
    scanf("%d", &month);

    switch (month) {
        case 1:
            printf("31 days\n");
            break;
        case 2:
            printf("28 days\n");
            break;
    }
    return 0;
}
