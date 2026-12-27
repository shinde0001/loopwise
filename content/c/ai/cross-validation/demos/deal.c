#include <stdio.h>

int main(void) {
    int n = 12;
    int parts = 4;
    for (int part = 0; part < parts; part++) {
        printf("round %d: ", part + 1);
        for (int i = 0; i < n; i++) {
            printf("%s", i % parts == part ? "T" : ".");
        }
        printf("\n");
    }
    return 0;
}
