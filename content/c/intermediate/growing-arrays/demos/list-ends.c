#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int arrived[6] = {120, 40, 300, 75, 60, 90};
    int *amounts = malloc(4 * sizeof *amounts);
    if (amounts == NULL) {
        return 1;
    }
    for (int i = 0; i < 6; i++) {
        amounts[i] = arrived[i];
    }
    printf("Stored %d amounts\n", 6);
    free(amounts);
    return 0;
}
