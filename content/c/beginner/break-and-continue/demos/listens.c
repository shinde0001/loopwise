#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        int cancel = 0;
        scanf("%d", &cancel);

        if (cancel == 1) {
            break;
        }
        printf("Note %d\n", i);
    }

    printf("Please take your cash\n");
    return 0;
}
