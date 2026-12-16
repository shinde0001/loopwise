#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

void callee(uintptr_t caller_local) {
    int mine = 0;
    printf("callee is below its caller: %d\n", (uintptr_t)&mine < caller_local);
}

int main(void) {
    int local = 0;
    int *block = malloc(sizeof *block);
    if (block == NULL) {
        return 1;
    }
    callee((uintptr_t)&local);
    printf("heap block is below the stack: %d\n", (uintptr_t)block < (uintptr_t)&local);
    free(block);
    return 0;
}
