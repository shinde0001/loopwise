#include <stdio.h>

int main(void) {
    int choice = 0;
    int got = 0;

    do {
        printf("Choose 1 to 5:\n");
        got = scanf("%d", &choice);

        if (got == 0) {
            char sign = ' ';
            int more = 0;
            do {
                more = scanf("%c", &sign);
            } while (more == 1 && sign != '\n');
        }
    } while (got == 0 || (got == 1 && (choice < 1 || choice > 5)));

    if (got == 1) {
        printf("You chose %d\n", choice);
    } else {
        printf("No answer\n");
    }
    return 0;
}
