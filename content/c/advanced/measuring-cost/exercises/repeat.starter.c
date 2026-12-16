#include <stdio.h>

int main(void) {
    int n;
    int numbers[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &numbers[i]);
    }
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (numbers[i] == numbers[j]) {
                printf("Repeat: %d\n", numbers[i]);
                return 0;
            }
        }
    }
    printf("No repeat\n");
    return 0;
}
