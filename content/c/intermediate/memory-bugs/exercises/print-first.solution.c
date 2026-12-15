#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 1) {
        return 1;
    }
    int *amounts = malloc(n * sizeof *amounts);
    if (amounts == NULL) {
        return 1;
    }
    int largest = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &amounts[i]);
        if (i == 0 || amounts[i] > amounts[largest]) {
            largest = i;
        }
    }
    printf("Largest: %d (number %d)\n", amounts[largest], largest + 1);
    free(amounts);
    amounts = NULL;
    return 0;
}
