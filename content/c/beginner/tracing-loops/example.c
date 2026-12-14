#include <stdio.h>

int main(void) {
    int n = 0;
    int total = 0;
    scanf("%d", &n);

    for (int i = 1; i <= n; i++) {
        int notes = 0;
        scanf("%d", &notes);
        total = total + notes;
        printf("i %d, notes %d, total %d\n", i, notes, total);
    }

    printf("Paid out: %d notes\n", total);
    return 0;
}
